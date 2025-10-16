import './Dashboard.css';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { MoveDown } from 'lucide-react';
import { color } from 'motion';




const Dashboard = () => {
    const [filters, setFilters] = useState({ status: '', dateRange: '' });

    const handleDateRangeChange = (e) => {
        setFilters({ ...filters, dateRange: e.target.value });
    };

    const handleStatusChange = () => {
        setFilters({ ...filters, dateRange: e.target.value })
    }

    const downArrow = <MoveDown size={12} />;
    return (
        <div className="dash-container">
            <div className="navbar">
                <h2>ticktock</h2>
                <h4>Timesheet</h4>
                <div className="nav-left">
                    <h3>John Doe </h3>
                    <ChevronDown size={20} />
                </div>

            </div>
            <div className="main-container">
                <h2>Your Timesheet</h2>
                <div className="range">
                    <select className='range-box' value={filters.dateRange} onChange={handleDateRangeChange}>
                        <option value="">Date Range</option>
                        <option value="jan1-jan5">1-5 Jan 2024</option>
                        <option value="jan8-jan12">8-12 Jan 2024</option>
                        <option value="jan15-jan19">15-19 Jan 2024</option>
                        <option value="jan22-jan26">22-26 Jan 2024</option>
                        <option value="jan29-feb2">29 Jan-2 Feb 2024</option>
                    </select>

                    <select className='range-box' value={filters.status} onChange={handleStatusChange}>
                        <option value="">Status</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="INCOMPLETE">Incomplete</option>
                        <option value="MISSING">Missing</option>
                    </select>
                </div>
                <div className="table-sheet">
                    <div className="heading">
                        <div className='week'>
                            <h4>WEEK #{downArrow} </h4>
                        </div>
                        <h4>DATE    {downArrow}</h4>
                        <h4>STATUS {downArrow} </h4>
                        <h4>ACTIONS </h4>

                    </div>







                </div>

            </div>


        </div>

    )
}

export default Dashboard