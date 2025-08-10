"use client";
import React, {
  StrictMode,
  useCallback,
  useMemo,
  useState,
  useRef,
} from "react";

import type {
  ColDef,
  GridReadyEvent,
  IDatasource,
  GetRowIdParams,
} from "ag-grid-community";
import {
  InfiniteRowModelModule,
  ModuleRegistry,
  PaginationModule,
  ValidationModule,
} from "ag-grid-community";
import type { CustomCellRendererProps } from "ag-grid-react";
import { AgGridReact } from "ag-grid-react";

ModuleRegistry.registerModules([
  InfiniteRowModelModule,
  PaginationModule,
  ...(process.env.NODE_ENV !== "production" ? [ValidationModule] : []),
]);

export const InfiniteGridExample = () => {
  const containerStyle = useMemo(() => ({ width: "100%", height: "100%" }), []);
  const gridStyle = useMemo(() => ({ height: "100%", width: "100%" }), []);
  const gridRef = useRef<AgGridReact>(null);

  const [currentPage, setCurrentPage] = useState(0);
  const [rowCount, setRowCount] = useState(1000); // null means unknown
  const [key, setKey] = useState(0); // to force refresh grid

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
    // this row shows the row index, doesn't use any data from the row
    {
      headerName: "ID",
      maxWidth: 100,
      // it is important to have node.id here, so that when the id changes (which happens
      // when the row is loaded) then the cell is refreshed.
      valueGetter: "node.id",
      cellRenderer: (props: CustomCellRendererProps) => {
        if (props.value !== undefined) {
          return props.value;
        } else {
          return (
            <img src="https://www.ag-grid.com/example-assets/loading.gif" />
          );
        }
      },
    },
    { field: "athlete", minWidth: 150 },
    { field: "age" },
    { field: "country", minWidth: 150 },
    { field: "year" },
    { field: "date", minWidth: 150 },
    { field: "sport", minWidth: 150 },
    { field: "gold" },
    { field: "silver" },
    { field: "bronze" },
    { field: "total" },
  ]);
  const defaultColDef = useMemo<ColDef>(() => {
    return {
      flex: 1,
      minWidth: 100,
      sortable: false,
    };
  }, []);

  const onGridReady = useCallback((params: GridReadyEvent) => {
    fetch("https://www.ag-grid.com/example-assets/olympic-winners.json")
      .then((resp) => resp.json())
      .then((data) => {
        const dataSource: IDatasource = {
          rowCount: undefined,
          getRows: (params) => {
            console.log(
              "asking for " + params.startRow + " to " + params.endRow
            );
            const rows = data.slice(params.startRow, params.endRow);
            params.successCallback(rows, 1000);
            // At this point in your code, you would call the server.
            // To make the demo look real, wait for 500ms before returning
            // setTimeout(function () {
            //   // take a slice of the total rows
            //   const rowsThisPage = data.slice(params.startRow, params.endRow);
            //   // if on or after the last page, work out the last row.
            //   let lastRow = -1;
            //   if (data.length <= params.endRow) {
            //     lastRow = data.length;
            //   }
            //   // call the success callback
            //   params.successCallback(rowsThisPage, lastRow);
            // }, 500);
          },
        };
        setRowCount(10000);
        params.api.setGridOption("datasource", dataSource);
      });
  }, []);

  const PAGE_SIZE = 20;
  const totalPages = rowCount ? Math.ceil(rowCount / PAGE_SIZE) : 1;
  console.log("Total Pages: ", totalPages);
  console.log(rowCount);

  const getRowId = useCallback(function (params: GetRowIdParams) {
    return params.data.id;
  }, []);

  const goToPage = (pageNum: number) => {
    console.log(pageNum);
    console.log(!gridRef.current);
    if (!gridRef.current) return;
    setCurrentPage(pageNum);
    const api = gridRef.current!.api;
    const startRow = pageNum * PAGE_SIZE;
    const endRow = startRow + PAGE_SIZE;

    api.setDatasource({
      getRows: async (params) => {
        try {
          fetch("https://www.ag-grid.com/example-assets/olympic-winners.json")
            .then((resp) => resp.json())
            .then((data) => {
              const result = data.slice(startRow, endRow);
              params.successCallback(result, 10000);
            });
        } catch {
          params.failCallback();
        }
        params.api.purgeInfiniteCache(); // clear old cache
      },
    });
  };

  return (
    <div style={containerStyle}>
      <div className="pagination-controls">
        <button
          disabled={currentPage === 0}
          onClick={() => goToPage(currentPage - 1)}
        >
          Previous
        </button>
        <span>
          {" "}
          Page {currentPage + 1} of {totalPages}{" "}
        </span>
        <button
          disabled={currentPage + 1 >= totalPages}
          onClick={() => goToPage(currentPage + 1)}
        >
          Next
        </button>
      </div>

      <div style={gridStyle}>
        <AgGridReact
          ref={gridRef}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          rowBuffer={0}
          rowModelType={"infinite"}
          cacheBlockSize={10}
          cacheOverflowSize={2}
          maxConcurrentDatasourceRequests={1}
          infiniteInitialRowCount={1000}
          maxBlocksInCache={10}
          onGridReady={onGridReady}
          pagination={true}
          paginationAutoPageSize={true}
          getRowId={getRowId}
        />
      </div>
    </div>
  );
};
