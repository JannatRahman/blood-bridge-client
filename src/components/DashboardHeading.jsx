import React from 'react';


const DashboardHeading = ({title, description}) => {
  return (
    <div className="animate-slide-up">
      <div className='border-b border-white dark:border-slate-800 pb-5'>
              <h1 className='text-3xl font-extrabold flex items-center gap-2 text-slate-900 dark:text-slate-100'>{title} </h1>
              <p className='text-slate-700 dark:text-slate-400 pt-2 flex items-center gap-2'>{description} </p>
            </div>
    </div>
  );
};

export default DashboardHeading;