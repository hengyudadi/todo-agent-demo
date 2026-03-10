/**
 * Success response helper
 */
function successResponse(res, data, message = 'Success', statusCode = 200) {
  return res.status(statusCode).json({
    success: true,
    data,
    message
  });
}

/**
 * Error response helper
 */
function errorResponse(res, error, code = 'ERROR', statusCode = 400) {
  return res.status(statusCode).json({
    success: false,
    error,
    code
  });
}

/**
 * Paginated response helper
 */
function paginatedResponse(res, data, pagination, message = 'Success') {
  return res.status(200).json({
    success: true,
    data,
    message,
    pagination: {
      total: pagination.total,
      page: pagination.page,
      limit: pagination.limit,
      totalPages: Math.ceil(pagination.total / pagination.limit)
    }
  });
}

module.exports = {
  successResponse,
  errorResponse,
  paginatedResponse
};