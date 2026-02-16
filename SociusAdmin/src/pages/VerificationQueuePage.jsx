import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Table from '../components/common/Table';

// Mock Data matching the screenshot
const initialRequests = [
  { id: 'U203456', role: 'User', submittedOn: '04/24/2024 10:15 AM', status: 'Pending' },
  { id: 'U198765', role: 'Volunteer', submittedOn: '04/24/2024 09:45 AM', status: 'Pending' },
  { id: 'U210123', role: 'Both', submittedOn: '04/23/2024 03:30 PM', status: 'Pending' },
  { id: 'U204567', role: 'User', submittedOn: '04/23/2024 11:50 AM', status: 'Pending' },
  { id: 'U200789', role: 'Volunteer', submittedOn: '04/22/2024 02:25 PM', status: 'Pending' },
  { id: 'U195432', role: 'Both', submittedOn: '04/21/2024 04:10 PM', status: 'Pending' },
  { id: 'U207654', role: 'User', submittedOn: '04/21/2024 09:20 AM', status: 'Pending' },
  { id: 'U208321', role: 'Volunteer', submittedOn: '04/20/2024 01:45 PM', status: 'Pending' },
];

const VerificationQueuePage = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('Pending');
  const [dateFilter, setDateFilter] = useState('Today');
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleFilterChange = async (setter, value) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setter(value);
    setIsLoading(false);
    setCurrentPage(1);
  };

  // Simple filter component to match the text-based design
  const FilterGroup = ({ label, options, selected, onSelect }) => (
    <div className="flex flex-col sm:flex-row sm:items-center text-sm gap-2 sm:gap-0">
      <span className="font-bold text-gray-800 dark:text-gray-200 mr-2 whitespace-nowrap">{label}:</span>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {options.map((option, idx) => (
          <React.Fragment key={option}>
            <button
              onClick={() => onSelect(option)}
              className={`${
                selected === option
                  ? 'text-red-800 font-medium'
                  : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
              } transition-colors whitespace-nowrap`}
            >
              {option}
            </button>
            {idx < options.length - 1 && (
              <span className="text-gray-300 dark:text-gray-600 hidden sm:inline">|</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  const columns = [
    { header: 'User ID', accessor: 'id', className: 'font-medium text-gray-900 dark:text-white' },
    { header: 'Role Requested', accessor: 'role', className: 'text-gray-700 dark:text-gray-300' },
    { header: 'Submitted On', accessor: 'submittedOn', className: 'text-gray-700 dark:text-gray-300' },
    { header: 'Status', accessor: 'status', className: 'text-gray-700 dark:text-gray-300' },
    {
        header: 'Action',
        accessor: 'action',
        className: 'text-center',
        render: (row) => (
            <Button
                variant="secondary"
                onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/verification/${row.id}`);
                }}
                className="px-4 py-1 text-sm shadow-sm"
            >
                Review
            </Button>
        )
    }
  ];

  const filteredData = useMemo(() => {
    return initialRequests.filter(item => {
      const matchesSearch = 
        item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.status.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'Pending' ? item.status === 'Pending' : 
                           statusFilter === 'Approved' ? item.status === 'Approved' :
                           statusFilter === 'Rejected' ? item.status === 'Rejected' : true;
      
      // Mock date filter logic
      // In a real app, this would compare timestamps
      const matchesDate = true; 

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [searchTerm, statusFilter, dateFilter]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, currentPage]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Verification Queue</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Pending identity reviews for platform access
        </p>
      </motion.div>

      {/* Filters Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-4 border-0">
          <div className="flex flex-wrap gap-6 items-center">
            <FilterGroup 
              label="Status" 
              options={['Pending', 'Approved', 'Rejected']} 
              selected={statusFilter} 
              onSelect={(val) => handleFilterChange(setStatusFilter, val)} 
            />
            
            <div className="hidden sm:block w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
            
            <FilterGroup 
              label="Submission Date" 
              options={['Today', 'Last 7 days', 'Last 30 days']} 
              selected={dateFilter} 
              onSelect={(val) => handleFilterChange(setDateFilter, val)} 
            />
          </div>
        </Card>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Table
            data={paginatedData}
            columns={columns}
            isLoading={isLoading}
            onSearch={(value) => {
                setSearchTerm(value);
                setCurrentPage(1);
            }}
            searchPlaceholder="Search verification requests..."
            pagination={{
                currentPage,
                totalPages: Math.ceil(filteredData.length / itemsPerPage),
                totalItems: filteredData.length,
                itemsPerPage
            }}
            onPageChange={setCurrentPage}
            onRowClick={(row) => navigate(`/verification/${row.id}`)}
        />
      </motion.div>

      {/* Footer Disclaimer */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="pt-2"
      >
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Verification is used only to confirm account authenticity.
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Socius does not assess character, intent, or behavior.
        </p>
      </motion.div>
    </motion.div>
  );
};

export default VerificationQueuePage;