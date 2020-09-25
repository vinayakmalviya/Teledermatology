import React from 'react';
import { DateRangePicker } from 'react-date-range';

export default function () {
  const selectionRange = {
    startDate: new Date(),
    endDate: new Date(),
    key: 'selection',
  };
  return (
    <>
      <DateRangePicker
        ranges={[selectionRange]}
        // onChange={this.handleSelect}
      />
    </>
  );
}
