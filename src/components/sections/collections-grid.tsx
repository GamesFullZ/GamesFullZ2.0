"use client";

import { useState, useEffect } from "react";
import { Eye } from "lucide-react";
import { Pagination } from "@/components/ui/pagination";

interface Collection {
  id: number;
  name: string;
  description?: string;
  coverUrl?: string; // align with API field
  thumbnailUrl?: string; // fallback
  views?: number; // fallback
  createdAt?: string;
}

interface CollectionsAPIResponse {
  data?: {
    collections?: any[];
    pagination?: {
      page: number;
      pageSize: number;
      total: number;
      totalPages: number;
    };
  };
  error?: string | null;
}

export default function CollectionsGrid() {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 12,
    total: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchCollections = async (page: number) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/collections?page=${page}&pageSize=12`, { cache: "no-store" });
      const json: CollectionsAPIResponse = await response.json().catch(() => ({} as any));

      const itemsRaw = json?.data?.collections;
      const items = Array.isArray(itemsRaw) ? itemsRaw : [];
      const pg = json?.data?.pagination ?? { page, pageSize: 12, total: 0, totalPages: 0 };

      const mapped: Collection[] = items.map((c: any) => ({
        id: c?.id,
        name: c?.name ?? "Sin nombre",
        description: c?.description ?? "",
        coverUrl: c?.coverUrl ?? c?.imageUrl ?? c?.thumbnailUrl,
        thumbnailUrl: c?.thumbnailUrl,
        views: typeof c?.views === "number" ? c.views : 0,
        createdAt: c?.createdAt,
      }));

      setCollections(mapped);
      setPagination({
        page: pg.page,
        pageSize: pg.pageSize,
        total: pg.total,
        totalPages: pg.totalPages,
      });
    } catch (error) {
      console.error("Error fetching collections:", error);
      setCollections([]);
      setPagination((p) => ({ ...p, total: 0, totalPages: 0 }));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCollections(currentPage);
  }, [currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatViewCount = (count?: number) => {
    if (!count) return "0";
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
    return count.toString();
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Cargando colecciones...</p>
        </div>
      </div>
    );
  }

  // Empty state guard
  if (!collections || collections.length === 0) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h3 className="text-xl font-semibold text-foreground mb-2">Sin colecciones por ahora</h3>
        <p className="text-muted-foreground">Vuelve pronto, estamos preparando nuevas colecciones.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(collections ?? []).map((collection) => {
          const imageUrl = collection.coverUrl || collection.thumbnailUrl;
          return (
            <div
              key={collection.id}
              className="relative bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              <div className="relative h-48 bg-secondary/50">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={collection.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary">
                    <span className="text-4xl font-bold text-primary/60">
                      {collection.name.charAt(0)}
                    </span>
                  </div>
                )}
                
                {/* Overlay with collection info */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {collection.name}
                    </h3>
                    {collection.description && (
                      <p className="text-white/80 text-sm mb-3 line-clamp-2">
                        {collection.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <button className="bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-colors cursor-not-allowed opacity-75">
                        Próximamente
                      </button>
                      <div className="flex items-center space-x-1 bg-black/50 px-2 py-1 rounded-full">
                        <Eye className="h-4 w-4 text-white" />
                        <span className="text-white text-sm">
                          {formatViewCount(collection.views)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Automatic Pagination - Only show if there are multiple pages */}
      {pagination.totalPages > 1 && (
        <div className="mt-12">
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
          <div className="text-center mt-4">
            <p className="text-muted-foreground text-sm">
              Mostrando {collections.length} de {pagination.total} colecciones
              {pagination.totalPages > 1 && (
                <span className="ml-2">
                  (Página {pagination.page} de {pagination.totalPages})
                </span>
              )}
            </p>
          </div>
        </div>
      )}

      {/* Info about automatic pagination */}
      <div className="mt-8 bg-primary/5 border border-primary/20 rounded-lg p-4">
        <h4 className="font-semibold text-foreground mb-2">
          Sistema de paginación automática
        </h4>
        <p className="text-muted-foreground text-sm">
          Las colecciones se organizan automáticamente en páginas de 12 elementos. 
          Cuando se agregan nuevas colecciones, el sistema crea páginas adicionales automáticamente.
        </p>
      </div>
    </div>
  );
}