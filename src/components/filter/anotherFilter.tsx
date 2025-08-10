// MyCustomFilter.tsx
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useState,
} from 'react';
import type { IFilterParams, IFilterComp, IDoesFilterPassParams } from 'ag-grid-community';
import { useGridFilter } from 'ag-grid-react';

export default CustomFilter({model, onModelChange, colDef, getValue}) => {

  const valueChanged = useCallback(p => {
    console.log("Value changed:", p);
    const newValue = p.target.value;
    onModelChange(newValue === '' ? null : newValue);
  });

  const doesFilterPass = useCallback(({data, node}) => {
    console.log(data)
    const value = getValue(node)
    return value == model
  })

  useGridFilter({doesFilterPass});

  console.log("Current filter text:", model);

  return <>
    <input
      style={{ width: '100%' }}
      type="text"
      value={model || ''}
      onChange={valueChanged}
      placeholder="Filter..."
    />
  
  </>
};
