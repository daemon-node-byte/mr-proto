'use client';

import { useState, useRef, useCallback } from 'react';
import { useTarotStore, useAllSpreads } from '@/lib/store/tarotStore';
import { Spread, SpreadPosition } from '@/types';
import { defaultSpreads } from '@/lib/data/spreads';
import { 
  LayoutGrid, 
  Plus, 
  Trash2, 
  Edit2, 
  Save, 
  X, 
  GripVertical,
  Sparkles,
  Copy
} from 'lucide-react';

export default function SpreadsPage() {
  const spreads = useAllSpreads();
  const customSpreads = useTarotStore((s) => s.customSpreads);
  const addCustomSpread = useTarotStore((s) => s.addCustomSpread);
  const updateCustomSpread = useTarotStore((s) => s.updateCustomSpread);
  const deleteCustomSpread = useTarotStore((s) => s.deleteCustomSpread);

  const [isCreating, setIsCreating] = useState(false);
  const [editingSpread, setEditingSpread] = useState<Spread | null>(null);

  const handleCreate = () => {
    setIsCreating(true);
    setEditingSpread(null);
  };

  const handleEdit = (spread: Spread) => {
    setEditingSpread(spread);
    setIsCreating(false);
  };

  const handleDuplicate = (spread: Spread) => {
    addCustomSpread({
      name: `${spread.name} (Copy)`,
      description: spread.description,
      positions: spread.positions.map((pos, i) => ({
        ...pos,
        id: `pos-${Date.now()}-${i}`,
      })),
    });
  };

  const handleDelete = (spreadId: string) => {
    if (confirm('Are you sure you want to delete this spread?')) {
      deleteCustomSpread(spreadId);
    }
  };

  const handleSave = (spreadData: Omit<Spread, 'id' | 'createdAt' | 'updatedAt' | 'isDefault' | 'userId'>) => {
    if (editingSpread) {
      updateCustomSpread(editingSpread.id, spreadData);
    } else {
      addCustomSpread(spreadData);
    }
    setIsCreating(false);
    setEditingSpread(null);
  };

  const handleCancel = () => {
    setIsCreating(false);
    setEditingSpread(null);
  };

  if (isCreating || editingSpread) {
    return (
      <SpreadEditor
        spread={editingSpread}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Card Spreads</h1>
          <p className="text-gray-400">
            Choose from classic spreads or create your own
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white hover:bg-purple-500 transition-colors"
        >
          <Plus className="h-4 w-4" />
          Create Spread
        </button>
      </div>

      {/* Default Spreads */}
      <div>
        <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-4">
          Default Spreads
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {defaultSpreads.map((spread) => (
            <SpreadCard
              key={spread.id}
              spread={spread}
              onDuplicate={() => handleDuplicate(spread)}
            />
          ))}
        </div>
      </div>

      {/* Custom Spreads */}
      <div>
        <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-4">
          Your Custom Spreads ({customSpreads.length})
        </h2>
        {customSpreads.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {customSpreads.map((spread) => (
              <SpreadCard
                key={spread.id}
                spread={spread}
                isCustom
                onEdit={() => handleEdit(spread)}
                onDelete={() => handleDelete(spread.id)}
                onDuplicate={() => handleDuplicate(spread)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/20 p-12 text-center">
            <LayoutGrid className="h-12 w-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 mb-4">No custom spreads yet</p>
            <button
              onClick={handleCreate}
              className="text-purple-400 hover:text-purple-300 font-medium"
            >
              Create your first spread
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function SpreadCard({
  spread,
  isCustom = false,
  onEdit,
  onDelete,
  onDuplicate,
}: {
  spread: Spread;
  isCustom?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onDuplicate?: () => void;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 relative group">
      {/* Preview visualization */}
      <div className="h-32 mb-4 relative bg-black/30 rounded-xl overflow-hidden">
        <SpreadPreview positions={spread.positions} />
      </div>

      <h3 className="text-lg font-semibold text-white mb-1">{spread.name}</h3>
      <p className="text-sm text-gray-400 mb-3 line-clamp-2">{spread.description}</p>
      
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">
          {spread.positions.length} position{spread.positions.length !== 1 ? 's' : ''}
        </span>
        
        <div className="flex items-center gap-1">
          {onDuplicate && (
            <button
              onClick={onDuplicate}
              className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
              title="Duplicate"
            >
              <Copy className="h-4 w-4" />
            </button>
          )}
          {isCustom && onEdit && (
            <button
              onClick={onEdit}
              className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
              title="Edit"
            >
              <Edit2 className="h-4 w-4" />
            </button>
          )}
          {isCustom && onDelete && (
            <button
              onClick={onDelete}
              className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
              title="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {spread.isDefault && (
        <div className="absolute top-3 right-3">
          <span className="text-xs text-purple-400 bg-purple-500/20 px-2 py-1 rounded-full">
            Default
          </span>
        </div>
      )}
    </div>
  );
}

function SpreadPreview({ positions }: { positions: SpreadPosition[] }) {
  return (
    <div className="relative w-full h-full">
      {positions.map((pos, i) => (
        <div
          key={pos.id}
          className="absolute w-6 h-9 rounded border border-purple-500/50 bg-purple-500/20 flex items-center justify-center text-xs text-purple-300"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            transform: `translate(-50%, -50%) rotate(${pos.rotation || 0}deg)`,
          }}
        >
          {i + 1}
        </div>
      ))}
    </div>
  );
}

// Spread Editor Component
function SpreadEditor({
  spread,
  onSave,
  onCancel,
}: {
  spread: Spread | null;
  onSave: (data: Omit<Spread, 'id' | 'createdAt' | 'updatedAt' | 'isDefault' | 'userId'>) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(spread?.name || '');
  const [description, setDescription] = useState(spread?.description || '');
  const [positions, setPositions] = useState<SpreadPosition[]>(
    spread?.positions || []
  );
  const [selectedPosition, setSelectedPosition] = useState<string | null>(null);
  
  const canvasRef = useRef<HTMLDivElement>(null);

  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    // Add new position
    const newPosition: SpreadPosition = {
      id: `pos-${Date.now()}`,
      name: `Position ${positions.length + 1}`,
      description: '',
      x: Math.round(x),
      y: Math.round(y),
    };

    setPositions([...positions, newPosition]);
    setSelectedPosition(newPosition.id);
  }, [positions]);

  const handlePositionDrag = useCallback((id: string, e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      const x = ((moveEvent.clientX - rect.left) / rect.width) * 100;
      const y = ((moveEvent.clientY - rect.top) / rect.height) * 100;

      setPositions(prev => prev.map(pos => 
        pos.id === id 
          ? { ...pos, x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) }
          : pos
      ));
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, []);

  const handleUpdatePosition = (id: string, updates: Partial<SpreadPosition>) => {
    setPositions(prev => prev.map(pos => 
      pos.id === id ? { ...pos, ...updates } : pos
    ));
  };

  const handleDeletePosition = (id: string) => {
    setPositions(prev => prev.filter(pos => pos.id !== id));
    if (selectedPosition === id) setSelectedPosition(null);
  };

  const handleSave = () => {
    if (!name.trim() || positions.length === 0) return;
    onSave({ name, description, positions });
  };

  const selectedPos = positions.find(p => p.id === selectedPosition);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">
          {spread ? 'Edit Spread' : 'Create New Spread'}
        </h1>
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={!name.trim() || positions.length === 0}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 font-medium text-white hover:bg-purple-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="h-4 w-4" />
            Save Spread
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Panel - Details */}
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Spread Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., My Custom Spread"
              className="w-full rounded-lg border border-white/10 bg-black/30 px-4 py-2 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe when to use this spread..."
              rows={3}
              className="w-full rounded-lg border border-white/10 bg-black/30 px-4 py-2 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
            />
          </div>

          {/* Position Details */}
          {selectedPos && (
            <div className="rounded-xl border border-purple-500/50 bg-purple-500/10 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-white">Position Details</h3>
                <button
                  onClick={() => handleDeletePosition(selectedPos.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Name</label>
                <input
                  type="text"
                  value={selectedPos.name}
                  onChange={(e) => handleUpdatePosition(selectedPos.id, { name: e.target.value })}
                  className="w-full rounded border border-white/10 bg-black/30 px-3 py-1.5 text-sm text-white focus:border-purple-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Description</label>
                <input
                  type="text"
                  value={selectedPos.description}
                  onChange={(e) => handleUpdatePosition(selectedPos.id, { description: e.target.value })}
                  placeholder="What this position represents..."
                  className="w-full rounded border border-white/10 bg-black/30 px-3 py-1.5 text-sm text-white placeholder-gray-600 focus:border-purple-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Positions List */}
          <div>
            <h3 className="text-sm font-medium text-gray-300 mb-2">
              Positions ({positions.length})
            </h3>
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {positions.map((pos, i) => (
                <button
                  key={pos.id}
                  onClick={() => setSelectedPosition(pos.id)}
                  className={`w-full flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                    selectedPosition === pos.id
                      ? 'bg-purple-500/20 text-purple-300'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="w-5 h-5 rounded bg-purple-500/30 flex items-center justify-center text-xs">
                    {i + 1}
                  </span>
                  <span className="flex-1 truncate">{pos.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-white/10 bg-black/30 p-4">
            <p className="text-sm text-gray-400 mb-3">
              Click to add positions • Drag to move
            </p>
            <div
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="relative w-full aspect-[4/3] bg-gradient-to-br from-purple-950/30 to-black/50 rounded-xl cursor-crosshair"
            >
              {/* Grid lines */}
              <div className="absolute inset-0 opacity-20">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={`h-${i}`}
                    className="absolute w-full h-px bg-purple-500"
                    style={{ top: `${(i + 1) * 16.66}%` }}
                  />
                ))}
                {[...Array(7)].map((_, i) => (
                  <div
                    key={`v-${i}`}
                    className="absolute h-full w-px bg-purple-500"
                    style={{ left: `${(i + 1) * 12.5}%` }}
                  />
                ))}
              </div>

              {/* Positions */}
              {positions.map((pos, i) => (
                <div
                  key={pos.id}
                  className={`absolute w-10 h-14 rounded-lg border-2 flex flex-col items-center justify-center cursor-move transition-colors ${
                    selectedPosition === pos.id
                      ? 'border-purple-400 bg-purple-500/40'
                      : 'border-purple-500/50 bg-purple-500/20 hover:border-purple-400'
                  }`}
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: `translate(-50%, -50%) rotate(${pos.rotation || 0}deg)`,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPosition(pos.id);
                  }}
                  onMouseDown={(e) => handlePositionDrag(pos.id, e)}
                >
                  <span className="text-sm font-bold text-purple-200">{i + 1}</span>
                  <GripVertical className="h-3 w-3 text-purple-400/50" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
