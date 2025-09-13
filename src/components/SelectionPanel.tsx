import React from "react";
import type { Artwork } from "../types/Artwork";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

interface Props {
  selectedArtworks: Map<number, Artwork>;
}

const SelectionPanel: React.FC<Props> = ({ selectedArtworks }) => {
  const items = Array.from(selectedArtworks.values());

  return (
    <div className="p-3 border-1 border-round">
      <h3>Selected Artworks</h3>
      {items.length === 0 ? (
        <p>No items selected.</p>
      ) : (
        <DataTable
          value={items}
          paginator
          rows={12} // ek page me max 12 rows
        //   rowsPerPageOptions={[12]} // sirf 12 hi allow hoga
          stripedRows
          tableStyle={{ minWidth: "50rem" }}
        >
          <Column field="title" header="Title" />
            <Column field="place_of_origin" header="Place of Origin" />
          <Column field="artist_display" header="Artist" />
                <Column field="inscriptions" header="Inscriptions" />
                <Column field="date_start" header="Start Date" />
                <Column field="date_end" header="End Date" />
        </DataTable>
      )}
    </div>
  );
};

export default SelectionPanel;


