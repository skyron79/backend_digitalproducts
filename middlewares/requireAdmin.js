export const requireAdmin = (req, res, next) => {
  if (!req.session?.adminId) {
    return res.status(401).json({
      message: 'Please log in first',
    })
  }

  // Session contains an adminId: continue to the controller
  next()
}