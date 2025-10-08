import React, { useState } from 'react';

const Financial = () => {
  const [filters, setFilters] = useState({
    stockPerformance: '',
    buyerHolder: '',
    mutualFundHolders: '',
    growth: ''
  });
  const [searchTerm, setSearchTerm] = useState('');

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleDownloadCSV = () => {
    const headers = [
      'ID', 'NAICS', 'Unique ID', 'Company Name', 'Domain', 'Industry', 'Sector',
      'Full Time employees', 'Investor Website', 'Exchange', 'Address', 'City',
      'State', 'Country', 'Contact', 'Date & Time', 'Current Price', 'Market Cap',
      'Total Revenue', 'Revenue Growth', 'Profit Growth', 'Dividend Rate',
      'Dividend Yield', 'Date of Last Dividend', 'Five Years Average Dividend Yield',
      'Currency'
    ];

    const csvContent = [
      headers.join(','),
      ...tableData.map(row => [
        row.id, row.naics, row.uniqueId, row.companyName, row.domain, row.industry, row.sector,
        row.fullTimeEmployees, row.investorWebsite, row.exchange, row.address, row.city,
        row.state, row.country, row.contact, row.dateTime, row.currentPrice, row.marketCap,
        row.totalRevenue, row.revenueGrowth, row.profitGrowth, row.dividendRate,
        row.dividendYield, row.lastDividendDate, row.fiveYearAvgDividendYield,
        row.currency
      ].map(value => `"${value}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'financial_data.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const tableData = [
    {
      id: 'FC001',
      naics: '522110',
      uniqueId: 'FIN-789456',
      companyName: 'FinanceCorp',
      domain: 'financecorp.com',
      industry: 'Banking',
      sector: 'Financial Services',
      fullTimeEmployees: 8500,
      investorWebsite: 'invest.financecorp.com',
      exchange: 'NYSE',
      address: '123 Wall Street',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      contact: 'investor@financecorp.com',
      dateTime: '2023-05-15 14:30',
      currentPrice: 125.75,
      marketCap: '45.2B',
      totalRevenue: '12.8B',
      revenueGrowth: '8.2%',
      profitGrowth: '12.5%',
      dividendRate: 2.40,
      dividendYield: '1.9%',
      lastDividendDate: '2023-03-15',
      fiveYearAvgDividendYield: '2.1%',
      currency: 'USD'
    },
    {
      id: 'IP002',
      naics: '523910',
      uniqueId: 'INV-123789',
      companyName: 'InvestPro',
      domain: 'investpro.com',
      industry: 'Investment',
      sector: 'Financial Services',
      fullTimeEmployees: 3200,
      investorWebsite: 'ir.investpro.com',
      exchange: 'NASDAQ',
      address: '456 Financial Ave',
      city: 'Boston',
      state: 'MA',
      country: 'USA',
      contact: 'ir@investpro.com',
      dateTime: '2023-05-08 10:15',
      currentPrice: 89.50,
      marketCap: '18.7B',
      totalRevenue: '5.4B',
      revenueGrowth: '6.7%',
      profitGrowth: '9.3%',
      dividendRate: 1.60,
      dividendYield: '1.8%',
      lastDividendDate: '2023-03-10',
      fiveYearAvgDividendYield: '1.9%',
      currency: 'USD'
    },
    {
      id: 'WB003',
      naics: '523930',
      uniqueId: 'WB-456123',
      companyName: 'WealthBuilder',
      domain: 'wealthbuilder.com',
      industry: 'Financial Planning',
      sector: 'Financial Services',
      fullTimeEmployees: 1200,
      investorWebsite: 'investors.wealthbuilder.com',
      exchange: 'NYSE',
      address: '789 Capital Blvd',
      city: 'San Francisco',
      state: 'CA',
      country: 'USA',
      contact: 'contact@wealthbuilder.com',
      dateTime: '2023-05-02 16:45',
      currentPrice: 65.25,
      marketCap: '7.8B',
      totalRevenue: '2.1B',
      revenueGrowth: '15.3%',
      profitGrowth: '18.7%',
      dividendRate: 0.90,
      dividendYield: '1.4%',
      lastDividendDate: '2023-02-28',
      fiveYearAvgDividendYield: '1.2%',
      currency: 'USD'
    },
    {
      id: 'GS004',
      naics: '522110',
      uniqueId: 'GS-112233',
      companyName: 'GlobalSavings',
      domain: 'globalsavings.com',
      industry: 'Banking',
      sector: 'Financial Services',
      fullTimeEmployees: 6000,
      investorWebsite: 'ir.globalsavings.com',
      exchange: 'LSE',
      address: '10 Downing Street',
      city: 'London',
      state: 'England',
      country: 'UK',
      contact: 'investor@globalsavings.com',
      dateTime: '2023-05-10 09:00',
      currentPrice: 210.30,
      marketCap: '60.5B',
      totalRevenue: '15.0B',
      revenueGrowth: '7.5%',
      profitGrowth: '11.0%',
      dividendRate: 3.10,
      dividendYield: '1.5%',
      lastDividendDate: '2023-03-20',
      fiveYearAvgDividendYield: '1.6%',
      currency: 'GBP'
    }
  ];

  const filteredData = tableData.filter(row => {
    const matchesSearchTerm = Object.values(row).some(value =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    );

    const matchesFilters =
      (filters.stockPerformance === '' || 
        (filters.stockPerformance === 'High' && row.revenueGrowth && parseFloat(row.revenueGrowth) > 10) || 
        (filters.stockPerformance === 'Medium' && row.revenueGrowth && parseFloat(row.revenueGrowth) <= 10 && parseFloat(row.revenueGrowth) > 5) || 
        (filters.stockPerformance === 'Low' && row.revenueGrowth && parseFloat(row.revenueGrowth) <= 5)) &&
      (filters.buyerHolder === '' || 
        (filters.buyerHolder === 'Institutional' && row.marketCap && parseFloat(row.marketCap) > 10) || 
        (filters.buyerHolder === 'Retail' && row.marketCap && parseFloat(row.marketCap) <= 10)) &&
      (filters.mutualFundHolders === '' || 
        (filters.mutualFundHolders === 'High' && row.marketCap && parseFloat(row.marketCap) > 20) || 
        (filters.mutualFundHolders === 'Medium' && row.marketCap && parseFloat(row.marketCap) <= 20 && parseFloat(row.marketCap) > 5) || 
        (filters.mutualFundHolders === 'Low' && row.marketCap && parseFloat(row.marketCap) <= 5)) &&
      (filters.growth === '' || 
        (filters.growth === 'High' && row.profitGrowth && parseFloat(row.profitGrowth) > 15) || 
        (filters.growth === 'Medium' && row.profitGrowth && parseFloat(row.profitGrowth) <= 15 && parseFloat(row.profitGrowth) > 8) || 
        (filters.growth === 'Low' && row.profitGrowth && parseFloat(row.profitGrowth) <= 8));

    return matchesSearchTerm && matchesFilters;
  });

  return (
    <div className="financial-section-container">
      <div className="header-controls">
        <h2>Financial</h2>
        <div className="action-items">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <span className="search-icon">🔍</span>
          </div>
          <button className="download-csv-btn" onClick={handleDownloadCSV}>
            Download CSV
          </button>
        </div>
      </div>
      
      <div className="section-subtle-divider" />
      <div className="filters">
        {/* same filters */}
      </div>
      
      <div className="table-container" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 1 }}>
            <tr>
              <th colSpan="9">About</th>
              <th colSpan="6">Location</th>
              <th colSpan="6">Finance</th>
              <th colSpan="5">Dividend</th>
            </tr>
            <tr>
              <th>ID</th>
              <th>NAICS</th>
              <th>Unique ID</th>
              <th>Company Name</th>
              <th>Domain</th>
              <th>Industry</th>
              <th>Sector</th>
              <th>Full Time employees</th>
              <th>Investor Website</th>
              
              <th>Exchange</th>
              <th>Address</th>
              <th>City</th>
              <th>State</th>
              <th>Country</th>
              <th>Contact</th>
              
              <th>Date & Time</th>
              <th>Current Price</th>
              <th>Market Cap</th>
              <th>Total Revenue</th>
              <th>Revenue Growth</th>
              <th>Profit Growth</th>
              
              <th>Dividend Rate</th>
              <th>Dividend Yield</th>
              <th>Date of Last Dividend</th>
              <th>Five Years Average Dividend Yield</th>
              <th>Currency</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, index) => (
              <tr key={index}>
                {/* About */}
                <td>{row.id}</td>
                <td>{row.naics}</td>
                <td>{row.uniqueId}</td>
                <td>{row.companyName}</td>
                <td>{row.domain}</td>
                <td>{row.industry}</td>
                <td>{row.sector}</td>
                <td>{row.fullTimeEmployees}</td>
                <td>{row.investorWebsite}</td>
                
                {/* Location */}
                <td>{row.exchange}</td>
                <td>{row.address}</td>
                <td>{row.city}</td>
                <td>{row.state}</td>
                <td>{row.country}</td>
                <td>{row.contact}</td>
                
                {/* Finance */}
                <td>{row.dateTime}</td>
                <td>{row.currentPrice}</td>
                <td>{row.marketCap}</td>
                <td>{row.totalRevenue}</td>
                <td>{row.revenueGrowth}</td>
                <td>{row.profitGrowth}</td>
                
                {/* Dividend */}
                <td>{row.dividendRate}</td>
                <td>{row.dividendYield}</td>
                <td>{row.lastDividendDate}</td>
                <td>{row.fiveYearAvgDividendYield}</td>
                <td>{row.currency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Financial;