import React, { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { fetchArtworks } from "../api/artworks";
import type { Artwork } from "../types/Artwork";
import BulkSelectionPanel from "./BulkSelectionPanel";


interface Props {
  selectedIds: Set<number>;
  setSelectedIds: React.Dispatch<React.SetStateAction<Set<number>>>;
  selectedArtworks: Map<number, Artwork>;
  setSelectedArtworks: React.Dispatch<React.SetStateAction<Map<number, Artwork>>>;
}


const ArtworksTable: React.FC<Props> = ({
  selectedIds,
  setSelectedIds,
  selectedArtworks,
  setSelectedArtworks
}) => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    loadData(page);
  }, [page]);

  async function loadData(page: number) {
    setLoading(true);
    try {
      const response = await fetchArtworks(page);

      const items: Artwork[] = response.data.map((item: any) => ({
        id: item.id,
        title: item.title,
        place_of_origin: item.place_of_origin,
        artist_display: item.artist_display,
        inscriptions: item.inscriptions,
        date_start: item.date_start,
        date_end: item.date_end,
      }));

      setArtworks(items);
      setTotalRecords(response.pagination.total);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }



function onSelectionChange(e: any) {
  const newSelectedIds = new Set(selectedIds);
  const newSelectedArtworks = new Map(selectedArtworks);

  e.value.forEach((row: Artwork) => {
    newSelectedIds.add(row.id);
    newSelectedArtworks.set(row.id, row);
  });

  const currentPageIds = artworks.map((a) => a.id);
  currentPageIds.forEach((id) => {
    if (!e.value.some((row: Artwork) => row.id === id)) {
      newSelectedIds.delete(id);
      newSelectedArtworks.delete(id);
    }
  });

  setSelectedIds(newSelectedIds);
  setSelectedArtworks(newSelectedArtworks);
}



  return (
    <DataTable
      value={artworks}
      paginator
      rows={12}
      totalRecords={totalRecords}
      lazy
      loading={loading}
      first={(page - 1) * 12}
    //   onPage={(e) => setPage(e.page + 1)}
    onPage={(e) => setPage((e.page ?? 0) + 1)}

      selectionMode="checkbox"
      selection={artworks.filter((a) => selectedIds.has(a.id))}
      onSelectionChange={onSelectionChange}
      dataKey="id"
    >
  
      <Column selectionMode="multiple" headerStyle={{ width: "1rem" }} />
       <Column
       header={() => (
       <div className="flex align-items-center">
       <BulkSelectionPanel
        selectedIds={selectedIds}
        setSelectedIds={setSelectedIds}
        selectedArtworks={selectedArtworks}
        setSelectedArtworks={setSelectedArtworks}
       />
      </div>
      )}
//   field="title"
      />  
      <Column field="title" header="Title" />
      <Column field="place_of_origin" header="Place of Origin" />
      <Column field="artist_display" header="Artist" />
      <Column field="inscriptions" header="Inscriptions" />
      <Column field="date_start" header="Start Date" />
      <Column field="date_end" header="End Date" />
    </DataTable>
  );
};

export default ArtworksTable;
