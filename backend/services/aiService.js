import OpenAI from "openai";

const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_API_KEY || "gpt-4o-mini";

const client = apiKey ? new OpenAI({ apiKey }) : null;

/**
 * Generates a natural-language "why this car suits you" explanation.
 * Falls back to a deterministic template generator when no OpenAI API
 * key is configured, so the app is fully functional without one.
 */
export async function explainRecommendation(car, preferences, breakdown) {
  if (!client) {
    return ruleBasedExplanation(car, preferences, breakdown);
  }

  try {
    const prompt = buildExplanationPrompt(car, preferences, breakdown);
    const completion = await client.chat.completions.create({
      model,
      messages: [
        {
          role: "system",
          content:
            "You are an expert Indian car buying advisor. Respond ONLY with strict JSON matching the requested schema. Be concise, specific, and avoid generic filler.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.6,
      response_format: { type: "json_object" },
    });

    const text = completion.choices[0]?.message?.content || "{}";
    const parsed = JSON.parse(text);
    return normalizeExplanation(parsed, car);
  } catch (err) {
    console.error("OpenAI explanation failed, using fallback:", err.message);
    return ruleBasedExplanation(car, preferences, breakdown);
  }
}

function buildExplanationPrompt(car, preferences, breakdown) {
  return `
Buyer preferences: ${JSON.stringify(preferences)}
Car: ${car.make} ${car.model} ${car.variant}
Price: ₹${car.price.min}L - ₹${car.price.max}L
Fuel: ${car.fuelType}, Transmission: ${car.transmission}
Mileage: ${car.mileage} ${car.mileageUnit}
Safety rating: ${car.safetyRating}/5
Seats: ${car.seatingCapacity}
Features: ${car.features.join(", ")}
Score breakdown (0-100): ${JSON.stringify(breakdown)}

Return JSON with this exact shape:
{
  "summary": "2-3 sentence explanation of why this car suits the buyer",
  "pros": ["short pro", "short pro", "short pro"],
  "cons": ["short con", "short con"],
  "bestFor": "one short phrase describing the ideal owner"
}
`.trim();
}

function normalizeExplanation(parsed, car) {
  return {
    summary: parsed.summary || `${car.make} ${car.model} is a solid match for your stated needs.`,
    pros: Array.isArray(parsed.pros) && parsed.pros.length ? parsed.pros : car.pros.slice(0, 3),
    cons: Array.isArray(parsed.cons) && parsed.cons.length ? parsed.cons : car.cons.slice(0, 2),
    bestFor: parsed.bestFor || "Buyers looking for a balanced daily driver",
  };
}

function ruleBasedExplanation(car, preferences, breakdown) {
  const reasons = [];

  if (breakdown.budget >= 70) reasons.push("comfortably fits your budget");
  if (breakdown.safety >= 80) reasons.push("offers one of the higher safety ratings in its class");
  if (breakdown.mileage >= 75) reasons.push("delivers strong fuel efficiency");
  if (breakdown.purpose >= 70 && preferences.purpose?.length)
    reasons.push(`is well suited for ${preferences.purpose.join(" and ").toLowerCase()} use`);
  if (breakdown.reviews >= 75) reasons.push("has consistently positive owner reviews");

  const reasonText = reasons.length
    ? reasons.slice(0, 3).join(", ")
    : "balances price, safety, and running costs reasonably well";

  const summary = `${car.make} ${car.model} ${car.variant} ${reasonText}. Based on your priorities, it lands among the strongest options in this price range.`;

  return {
    summary,
    pros: car.pros.slice(0, 3).length ? car.pros.slice(0, 3) : ["Well rounded package", "Good resale value", "Reliable after-sales network"],
    cons: car.cons.slice(0, 2).length ? car.cons.slice(0, 2) : ["Interior could feel basic at this price point"],
    bestFor: inferBestFor(preferences),
  };
}

function inferBestFor(preferences) {
  if (preferences.purpose?.includes("Family")) return "Families who need space and safety";
  if (preferences.purpose?.includes("City")) return "City commuters who value ease of driving";
  if (preferences.purpose?.includes("Highway")) return "Frequent highway drivers";
  if (preferences.purpose?.includes("Adventure")) return "Buyers who venture off the beaten path";
  return "Buyers looking for a dependable everyday car";
}

/**
 * Conversational chat: takes a free-text message + short history and
 * returns a natural language reply plus (optionally) car recommendations
 * derived from the same scoring engine, so answers stay grounded in the
 * real dataset instead of the model hallucinating car names.
 */
export async function chatReply({ message, history = [], candidateCars = [] }) {
  if (!client) {
    return ruleBasedChatReply(message, candidateCars);
  }

  try {
    const carsContext = candidateCars
      .slice(0, 8)
      .map(
        (c) =>
          `${c.make} ${c.model} ${c.variant} - ₹${c.price.min}-${c.price.max}L, ${c.fuelType}, ${c.mileage} ${c.mileageUnit}, safety ${c.safetyRating}/5, seats ${c.seatingCapacity}`
      )
      .join("\n");

    const messages = [
      {
        role: "system",
        content: `You are a helpful, concise Indian car buying assistant embedded in a car research app. Only recommend cars from this shortlist candidate list (do not invent cars):\n${carsContext}\n\nKeep replies under 120 words. Be specific about which car(s) you recommend and why.`,
      },
      ...history.map((h) => ({ role: h.role, content: h.content })),
      { role: "user", content: message },
    ];

    const completion = await client.chat.completions.create({
      model,
      messages,
      temperature: 0.7,
    });

    const reply =
      completion.choices[0]?.message?.content ||
      ruleBasedChatReply(message, candidateCars).reply;
    return { reply };
  } catch (err) {
    console.error("OpenAI chat failed, using fallback:", err.message);
    return ruleBasedChatReply(message, candidateCars);
  }
}

function ruleBasedChatReply(message, candidateCars) {
  if (!candidateCars.length) {
    return {
      reply:
        "Tell me a bit more about your budget, daily driving distance, and whether you need this car for family or solo commuting, and I'll suggest the best matches from our dataset.",
    };
  }

  const top = candidateCars.slice(0, 3);
  const lines = top.map(
    (c, i) =>
      `${i + 1}. ${c.make} ${c.model} ${c.variant} (₹${c.price.min}-${c.price.max}L) - ${c.mileage} ${c.mileageUnit}, safety ${c.safetyRating}/5`
  );

  return {
    reply: `Based on what you've described, here are strong options:\n${lines.join(
      "\n"
    )}\n\nThese balance running cost, safety, and everyday usability for your needs.`,
  };
}

export default { explainRecommendation, chatReply };
