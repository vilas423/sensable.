
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SAMPLE_DASHBOARD_DATA } from '../constants';
import { DashboardData } from '../types';

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white dark:bg-dark-card p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-600">
                <p className="label font-bold text-gray-800 dark:text-gray-200">{`${label}`}</p>
                <p className="intro text-brand-primary">{`Reports: ${payload[0].value}`}</p>
            </div>
        );
    }
    return null;
};

const Dashboard: React.FC = () => {
    return (
        <div className="bg-white dark:bg-dark-card p-6 rounded-xl shadow-lg animate-fade-in">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-gray-800 dark:text-gray-200">
                Community Accessibility Insights
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
                This dashboard shows an overview of crowdsourced accessibility data.
            </p>
            <div className="w-full h-96">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={SAMPLE_DASHBOARD_DATA}
                        margin={{
                            top: 5,
                            right: 20,
                            left: -10,
                            bottom: 5,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
                        <XAxis dataKey="name" tick={{ fill: 'currentColor' }} className="text-xs sm:text-sm" />
                        <YAxis tick={{ fill: 'currentColor' }} />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(142, 220, 250, 0.2)' }} />
                        <Legend />
                        <Bar dataKey="count" fill="#00A9E0" name="Number of Reports" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Dashboard;
