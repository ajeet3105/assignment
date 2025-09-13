import React, { useRef, useState } from "react";
import { OverlayPanel } from "primereact/overlaypanel";
import { Button } from "primereact/button";
import { InputNumber } from "primereact/inputnumber";
import type { Artwork } from "../types/Artwork";
import { fetchArtworks } from "../api/artworks";

interface Props {
  selectedIds: Set<number>;
  setSelectedIds: React.Dispatch<React.SetStateAction<Set<number>>>;
  selectedArtworks: Map<number, Artwork>;
  setSelectedArtworks: React.Dispatch<React.SetStateAction<Map<number, Artwork>>>;
}

const BulkSelectionPanel: React.FC<Props> = ({
//   selectedIds,
  setSelectedIds,
//   selectedArtworks,
  setSelectedArtworks
}) => {
  const overlayRef = useRef<OverlayPanel>(null);
  const [bulkCount, setBulkCount] = useState<number>(0);

 async function handleBulkSelect() {
  if (bulkCount <= 0) return;

  let remaining = bulkCount;
  let pageNum = 1;

  const newSelectedIds = new Set<number>();
  const newSelectedArtworks = new Map<number, Artwork>();

  while (remaining > 0) {
    const response = await fetchArtworks(pageNum);

    const items: Artwork[] = response.data.map((item: any) => ({
      id: item.id,
      title: item.title,
      place_of_origin: item.place_of_origin,
      artist_display: item.artist_display,
      inscriptions: item.inscriptions,
      date_start: item.date_start,
      date_end: item.date_end,
    }));

    if (items.length === 0) break; // stop if no more items

    for (let i = 0; i < items.length && remaining > 0; i++) {
      const row = items[i];
      newSelectedIds.add(row.id);
      newSelectedArtworks.set(row.id, row);
      remaining--;
    }

    pageNum++;
  }

  setSelectedIds(newSelectedIds);
  setSelectedArtworks(newSelectedArtworks);

  overlayRef.current?.hide();
  setBulkCount(0);
}


  return (
    <>
    <Button
  icon="pi pi-chevron-down"
  className="p-button-text"
  style={{
    background: "transparent",
    border: "none",
    boxShadow: "none",
    padding: 0,
    width: "auto",
    height: "auto",
  }}
  onClick={(e) => overlayRef.current?.toggle(e)}
/>

    

      {/* Overlay */}
      <OverlayPanel ref={overlayRef}>
        <div className="p-3" style={{ width: "280px" }}>
          <h4>Bulk Select</h4>
          <InputNumber
            value={bulkCount}
            onValueChange={(e) => setBulkCount(e.value ?? 0)}
            placeholder="Enter number"
            className="w-full mb-2"
          />
          <Button
            label="Submit"
            className="p-button-sm p-button-success w-full"
            onClick={handleBulkSelect}
          />
        </div>
      </OverlayPanel>
    </>
  );
};

export default BulkSelectionPanel;


