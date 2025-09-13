import React, { useState } from "react";
import ArtworksTable from "./components/ArtworksTable";
import SelectionPanel from "./components/SelectionPanel";
import type { Artwork } from "./types/Artwork";

const App: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const [selectedArtworks, setSelectedArtworks] = useState<Map<number, Artwork>>(new Map());

  return (
    <div className="p-4">
      <h2>TO-DO-APP</h2>
      
      <ArtworksTable 
        selectedIds={selectedIds} 
        setSelectedIds={setSelectedIds} 
        selectedArtworks={selectedArtworks}
        setSelectedArtworks={setSelectedArtworks}
      />

      <div className="mt-4">
        <SelectionPanel selectedArtworks={selectedArtworks} />
      </div>
    </div>
  );
};

export default App;
