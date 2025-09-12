import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { logsAPI } from '../services/api';

const ActivityLogs = () => {
  const { user, isAuthenticated } = useAuth();
  const [logs, setLogs] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('logs');
  const [filters, setFilters] = useState({
    activityType: '',
    page: 1,
    limit: 20
  });

  useEffect(() => {
    if (isAuthenticated && user) {
      fetchUserLogs();
      fetchActivitySummary();
    }
  }, [isAuthenticated, user, filters]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchUserLogs = async () => {
    try {
      setLoading(true);
      const response = await logsAPI.getUserLogs(user.id, filters);
      setLogs(response.logs || []);
      setError('');
    } catch (err) {
      setError('Failed to fetch activity logs');
      console.error('Error fetching logs:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchActivitySummary = async () => {
    try {
      const response = await logsAPI.getUserSummary(user.id, 7);
      setSummary(response);
    } catch (err) {
      console.error('Error fetching summary:', err);
    }
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const getActivityIcon = (activityType) => {
    const icons = {
      LOGIN: '🔐',
      LOGOUT: '🚪',
      REGISTER: '📝',
      APPOINTMENT_BOOK: '📅',
      APPOINTMENT_CANCEL: '❌',
      APPOINTMENT_UPDATE: '✏️',
      TOKEN_VALIDATION: '🔑',
      TOKEN_VALIDATION_FAILED: '⚠️',
      API_REQUEST: '🌐',
      ERROR: '🚨'
    };
    return icons[activityType] || '📋';
  };


  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1 // Reset to first page when filtering
    }));
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h2>
          <p className="text-gray-600">Please log in to view your activity logs.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">Activity Dashboard</h1>
            <p className="text-gray-600">Track your account activity and security events</p>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('logs')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'logs'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Activity Logs
              </button>
              <button
                onClick={() => setActiveTab('summary')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'summary'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Summary & Stats
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="p-6">
            {activeTab === 'logs' && (
              <div>
                {/* Filters */}
                <div className="mb-6 flex flex-wrap gap-4">
                  <select
                    value={filters.activityType}
                    onChange={(e) => handleFilterChange('activityType', e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Activities</option>
                    <option value="LOGIN">Login</option>
                    <option value="LOGOUT">Logout</option>
                    <option value="APPOINTMENT_BOOK">Appointment Booking</option>
                    <option value="APPOINTMENT_CANCEL">Appointment Cancellation</option>
                    <option value="TOKEN_VALIDATION">Token Validation</option>
                    <option value="ERROR">Errors</option>
                  </select>
                  
                  <select
                    value={filters.limit}
                    onChange={(e) => handleFilterChange('limit', parseInt(e.target.value))}
                    className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={10}>10 per page</option>
                    <option value={20}>20 per page</option>
                    <option value={50}>50 per page</option>
                  </select>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-red-600">{error}</p>
                  </div>
                )}

                {/* Loading */}
                {loading && (
                  <div className="text-center py-8">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="mt-2 text-gray-600">Loading activity logs...</p>
                  </div>
                )}

                {/* Logs Table */}
                {!loading && logs.length > 0 && (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Activity
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Endpoint
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            IP Address
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Device
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Timestamp
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {logs.map((log) => (
                          <tr key={log._id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <span className="text-lg mr-2">
                                  {getActivityIcon(log.activityType)}
                                </span>
                                <div>
                                  <div className="text-sm font-medium text-gray-900">
                                    {log.activityType.replace(/_/g, ' ')}
                                  </div>
                                  <div className="text-sm text-gray-500">
                                    {log.method} {log.statusCode}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {log.endpoint}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                log.success 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {log.success ? 'Success' : 'Failed'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {log.ipAddress}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {log.deviceInfo?.browser} on {log.deviceInfo?.os}
                              {log.deviceInfo?.isMobile && (
                                <span className="ml-1 text-xs text-blue-600">(Mobile)</span>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {formatTimestamp(log.timestamp)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {!loading && logs.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-600">No activity logs found.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'summary' && (
              <div>
                {summary && (
                  <div className="space-y-6">
                    {/* Activity Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {summary.activitySummary?.map((activity) => (
                        <div key={activity._id} className="bg-white border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center">
                            <span className="text-2xl mr-3">
                              {getActivityIcon(activity._id)}
                            </span>
                            <div>
                              <p className="text-sm font-medium text-gray-600">
                                {activity._id.replace(/_/g, ' ')}
                              </p>
                              <p className="text-2xl font-bold text-gray-900">
                                {activity.count}
                              </p>
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">
                            Last: {formatTimestamp(activity.lastActivity)}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Login Statistics */}
                    {summary.loginStats && summary.loginStats.length > 0 && (
                      <div className="bg-white border border-gray-200 rounded-lg p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">
                          Login Activity (Last 7 Days)
                        </h3>
                        <div className="space-y-2">
                          {summary.loginStats.map((stat) => (
                            <div key={stat._id} className="flex justify-between items-center py-2 border-b border-gray-100">
                              <span className="text-sm text-gray-600">{stat._id}</span>
                              <div className="flex space-x-4">
                                <span className="text-sm text-green-600">
                                  {stat.loginCount} logins
                                </span>
                                <span className="text-sm text-blue-600">
                                  {stat.logoutCount} logouts
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {!summary && (
                  <div className="text-center py-8">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="mt-2 text-gray-600">Loading summary...</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityLogs;
