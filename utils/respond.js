const respond = {
  ok: (res, data) => res.status(200).json({ success: true, data }),
  created: (res, data) => res.status(201).json({ success: true, data }),
  bad: (res, message) => res.status(400).json({ success: false, message }),
  unauthorized: (res, message = 'Unauthorized') => res.status(401).json({ success: false, message }),
  forbidden: (res, message = 'Forbidden') => res.status(403).json({ success: false, message }),
  notFound: (res, message = 'Not found') => res.status(404).json({ success: false, message }),
  error: (res, message = 'Server error', code = 500) => res.status(code).json({ success: false, message })
};

module.exports = { respond };