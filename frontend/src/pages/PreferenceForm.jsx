import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import { usePreferences } from "../context/PreferenceContext.jsx";
import { useRecommendations } from "../hooks/useCars.js";
import RangeSlider from "../components/RangeSlider.jsx";
import ChipGroup from "../components/ChipGroup.jsx";

const STEPS = ["Budget", "Fuel & Transmission", "Purpose", "Priorities", "Seats & Brands"];

const FUEL_OPTIONS = ["Petrol", "Diesel", "Hybrid", "Electric", "CNG"];
const TRANS_OPTIONS = ["Manual", "Automatic"];
const PURPOSE_OPTIONS = ["City", "Highway", "Family", "Adventure", "Daily Commute"];
const IMPORTANCE_OPTIONS = ["Low", "Medium", "High"];
const SEAT_OPTIONS = [5, 6, 7];
const BRAND_OPTIONS = [
  "Maruti Suzuki", "Hyundai", "Tata", "Mahindra", "Honda",
  "Toyota", "Kia", "MG", "Skoda", "Volkswagen",
];

export default function PreferenceForm() {
  const { preferences, updatePreferences } = usePreferences();
  const [step, setStep] = useState(0);
  const navigate = useNavigate();
  const { mutate, isPending } = useRecommendations();

  const isLast = step === STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      mutate(preferences, {
        onSuccess: (res) => {
          navigate("/recommendations", { state: { results: res.data, preferences } });
        },
      });
      return;
    }
    setStep((s) => s + 1);
  };

  return (
    <div className="mx-auto max-w-2xl animate-fadeIn">
      <div className="mb-8">
        <div className="mb-2 flex justify-between text-xs font-medium text-slate-500">
          <span>Step {step + 1} of {STEPS.length}</span>
          <span>{STEPS[step]}</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-2 rounded-full bg-brand-500 transition-all duration-500"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="glass-card p-6 sm:p-8">
        {step === 0 && (
          <StepBlock title="What's your budget?" subtitle="Drag to set your price range (in ₹ lakhs)">
            <RangeSlider
              min={3}
              max={50}
              value={preferences.budget}
              onChange={(budget) => updatePreferences({ budget })}
              formatLabel={(v) => `₹${v}L`}
            />
          </StepBlock>
        )}

        {step === 1 && (
          <div className="space-y-8">
            <StepBlock title="Preferred fuel type" subtitle="Select one or more (optional)">
              <ChipGroup options={FUEL_OPTIONS} value={preferences.fuelType} onChange={(fuelType) => updatePreferences({ fuelType })} />
            </StepBlock>
            <StepBlock title="Transmission" subtitle="Select one or more (optional)">
              <ChipGroup options={TRANS_OPTIONS} value={preferences.transmission} onChange={(transmission) => updatePreferences({ transmission })} />
            </StepBlock>
          </div>
        )}

        {step === 2 && (
          <StepBlock title="How will you mostly use it?" subtitle="Select all that apply">
            <ChipGroup options={PURPOSE_OPTIONS} value={preferences.purpose} onChange={(purpose) => updatePreferences({ purpose })} />
          </StepBlock>
        )}

        {step === 3 && (
          <div className="space-y-8">
            <StepBlock title="How important is mileage to you?">
              <ChipGroup
                options={IMPORTANCE_OPTIONS}
                value={preferences.mileageImportance}
                onChange={(mileageImportance) => updatePreferences({ mileageImportance })}
                multi={false}
              />
            </StepBlock>
            <StepBlock title="How important is safety to you?">
              <ChipGroup
                options={IMPORTANCE_OPTIONS}
                value={preferences.safetyImportance}
                onChange={(safetyImportance) => updatePreferences({ safetyImportance })}
                multi={false}
              />
            </StepBlock>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-8">
            <StepBlock title="Minimum seats required">
              <ChipGroup
                options={SEAT_OPTIONS.map(String)}
                value={String(preferences.seats)}
                onChange={(v) => updatePreferences({ seats: Number(v) })}
                multi={false}
              />
            </StepBlock>
            <StepBlock title="Preferred brands" subtitle="Optional — leave blank to see all brands">
              <ChipGroup options={BRAND_OPTIONS} value={preferences.preferredBrands} onChange={(preferredBrands) => updatePreferences({ preferredBrands })} />
            </StepBlock>
          </div>
        )}

        <div className="mt-10 flex items-center justify-between">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="btn-secondary disabled:opacity-40"
          >
            <ArrowLeft size={16} /> Back
          </button>
          <button onClick={handleNext} disabled={isPending} className="btn-primary">
            {isPending ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Finding cars...
              </>
            ) : isLast ? (
              <>
                Get Recommendations <ArrowRight size={18} />
              </>
            ) : (
              <>
                Next <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function StepBlock({ title, subtitle, children }) {
  return (
    <div>
      <h2 className="text-xl font-bold">{title}</h2>
      {subtitle && <p className="mb-4 mt-1 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
      <div className={subtitle ? "" : "mt-4"}>{children}</div>
    </div>
  );
}
