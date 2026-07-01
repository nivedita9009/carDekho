// This assignment has no login flow. Instead, the frontend generates a
// stable random userId (stored in localStorage) and sends it on every
// request via the `x-user-id` header. This lets us persist shortlists
// and search history per browser without building full auth.
export const identifyUser = (req, res, next) => {
  const headerName = process.env.USER_HEADER || "x-user-id";
  const userId = req.headers[headerName.toLowerCase()];

  if (!userId) {
    return res.status(400).json({
      success: false,
      message: `Missing required header: ${headerName}`,
    });
  }

  req.userId = userId;
  next();
};

export default identifyUser;
