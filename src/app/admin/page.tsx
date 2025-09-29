"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Trash2, Plus, Upload, Eye, Download } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Game {
  id: number;
  title: string;
  description?: string;
  coverUrl: string;
  status: 'nuevo' | 'actualizado' | 'normal';
  downloads: number;
  views: number;
  createdAt: string;
  updatedAt: string;
}

interface Collection {
  id: number;
  name: string;
  description?: string;
  thumbnailUrl: string;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export default function AdminPanel() {
  const [games, setGames] = useState<Game[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Form states
  const [newGame, setNewGame] = useState({
    title: '',
    description: '',
    coverUrl: '',
    bannerUrl: '',
    status: 'nuevo' as 'nuevo' | 'actualizado' | 'normal',
    platform: '',
    genres: '', // comma separated
    developer: '',
    publisher: '',
    releaseDate: '', // yyyy-mm-dd
    sizeGB: '' as unknown as number | '',
    version: '',
    languages: '', // comma separated or string
    os: '',
    processor: '',
    memory: '',
    graphics: '',
    storage: '',
    tags: '', // comma separated
    galleryInput: '' // one per line or comma separated
  });

  const [newCollection, setNewCollection] = useState({
    name: '',
    description: '',
    thumbnailUrl: ''
  });

  useEffect(() => {
    loadGames();
    loadCollections();
  }, []);

  const loadGames = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("bearer_token");
      const response = await fetch('/api/admin/games', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const json = await response.json();
        // Handle both {data: [...]} and direct array
        const list = Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];
        setGames(list as Game[]);
      } else {
        setMessage('Error cargando juegos');
      }
    } catch (error) {
      setMessage('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  const loadCollections = async () => {
    try {
      const token = localStorage.getItem("bearer_token");
      const response = await fetch('/api/admin/collections', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const collectionsData = await response.json();
        setCollections(collectionsData);
      }
    } catch (error) {
      console.error('Error loading collections:', error);
    }
  };

  const splitComma = (val: string) => val.split(',').map(s => s.trim()).filter(Boolean);
  const splitLinesOrCommaToArray = (val: string) => val
    .split(/\n|,/)
    .map(s => s.trim())
    .filter(Boolean);

  const addGame = async () => {
    // Basic required fields validation aligned with API schema
    if (!newGame.title || !newGame.description || !newGame.coverUrl || !newGame.bannerUrl || !newGame.platform || !newGame.genres || !newGame.developer || !newGame.publisher || !newGame.releaseDate || newGame.sizeGB === '' || !newGame.version || !newGame.languages || !newGame.os || !newGame.processor || !newGame.memory || !newGame.graphics || !newGame.storage) {
      setMessage('Por favor completa todos los campos obligatorios marcados con *');
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("bearer_token");

      const payload = {
        title: newGame.title,
        description: newGame.description,
        coverUrl: newGame.coverUrl,
        bannerUrl: newGame.bannerUrl,
        status: newGame.status,
        platform: newGame.platform,
        genres: splitComma(newGame.genres),
        developer: newGame.developer,
        publisher: newGame.publisher,
        releaseDate: new Date(newGame.releaseDate).getTime(),
        sizeGB: typeof newGame.sizeGB === 'string' ? parseFloat(newGame.sizeGB as unknown as string) : Number(newGame.sizeGB),
        version: newGame.version,
        languages: newGame.languages,
        os: newGame.os,
        processor: newGame.processor,
        memory: newGame.memory,
        graphics: newGame.graphics,
        storage: newGame.storage,
        tags: newGame.tags ? splitComma(newGame.tags) : [],
        gallery: newGame.galleryInput ? splitLinesOrCommaToArray(newGame.galleryInput) : []
      };

      const response = await fetch('/api/admin/games', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setMessage('Juego agregado exitosamente');
        setNewGame({
          title: '',
          description: '',
          coverUrl: '',
          bannerUrl: '',
          status: 'nuevo',
          platform: '',
          genres: '',
          developer: '',
          publisher: '',
          releaseDate: '',
          sizeGB: '' as unknown as number | '',
          version: '',
          languages: '',
          os: '',
          processor: '',
          memory: '',
          graphics: '',
          storage: '',
          tags: '',
          galleryInput: ''
        });
        loadGames();
      } else {
        const error = await response.json();
        setMessage(error.error || 'Error agregando juego');
      }
    } catch (error) {
      setMessage('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  const deleteGame = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar este juego?')) return;

    try {
      setLoading(true);
      const token = localStorage.getItem("bearer_token");
      const response = await fetch(`/api/admin/games/${id}?id=${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setMessage('Juego eliminado exitosamente');
        loadGames();
      } else {
        setMessage('Error eliminando juego');
      }
    } catch (error) {
      setMessage('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  const addCollection = async () => {
    if (!newCollection.name || !newCollection.thumbnailUrl) {
      setMessage('Nombre y URL de miniatura son obligatorios');
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("bearer_token");
      const response = await fetch('/api/admin/collections', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newCollection)
      });

      if (response.ok) {
        setMessage('Colección agregada exitosamente');
        setNewCollection({ name: '', description: '', thumbnailUrl: '' });
        loadCollections();
      } else {
        const error = await response.json();
        setMessage(error.error || 'Error agregando colección');
      }
    } catch (error) {
      setMessage('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  const deleteCollection = async (id: number) => {
    if (!confirm('¿Estás seguro de eliminar esta colección?')) return;

    try {
      setLoading(true);
      const token = localStorage.getItem("bearer_token");
      const response = await fetch(`/api/admin/collections/${id}?id=${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setMessage('Colección eliminada exitosamente');
        loadCollections();
      } else {
        setMessage('Error eliminando colección');
      }
    } catch (error) {
      setMessage('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-12 w-12 bg-primary rounded-lg flex items-center justify-center">
            <Upload className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white">Panel de Administración</h1>
            <p className="text-muted-foreground">Gestiona juegos y colecciones sin tocar código</p>
          </div>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-card border border-border rounded-lg">
            <p className="text-sm text-foreground">{message}</p>
          </div>
        )}

        <Tabs defaultValue="games" className="space-y-6">
          <TabsList className="grid grid-cols-2 w-full max-w-md">
            <TabsTrigger value="games">Juegos</TabsTrigger>
            <TabsTrigger value="collections">Colecciones</TabsTrigger>
          </TabsList>

          <TabsContent value="games" className="space-y-6">
            {/* Add Game Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Agregar Nuevo Juego
                </CardTitle>
                <CardDescription>
                  Completa la información del juego para agregarlo a la base de datos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Título *</label>
                    <Input
                      placeholder="Ej: Grand Theft Auto V"
                      value={newGame.title}
                      onChange={(e) => setNewGame({ ...newGame, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Estado *</label>
                    <Select value={newGame.status} onValueChange={(value: 'nuevo' | 'actualizado' | 'normal') => setNewGame({ ...newGame, status: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nuevo">Nuevo</SelectItem>
                        <SelectItem value="actualizado">Actualizado</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">URL de Portada *</label>
                    <Input
                      placeholder="https://ejemplo.com/portada.jpg"
                      value={newGame.coverUrl}
                      onChange={(e) => setNewGame({ ...newGame, coverUrl: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">URL de Banner *</label>
                    <Input
                      placeholder="https://ejemplo.com/banner.jpg"
                      value={newGame.bannerUrl}
                      onChange={(e) => setNewGame({ ...newGame, bannerUrl: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground">Descripción *</label>
                  <Textarea
                    placeholder="Descripción del juego..."
                    value={newGame.description}
                    onChange={(e) => setNewGame({ ...newGame, description: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Plataforma *</label>
                    <Input
                      placeholder="PC, PS5, Xbox..."
                      value={newGame.platform}
                      onChange={(e) => setNewGame({ ...newGame, platform: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Géneros (coma) *</label>
                    <Input
                      placeholder="Acción, Aventura"
                      value={newGame.genres}
                      onChange={(e) => setNewGame({ ...newGame, genres: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Tamaño (GB) *</label>
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="90"
                      value={newGame.sizeGB as number | ''}
                      onChange={(e) => setNewGame({ ...newGame, sizeGB: e.target.value as unknown as number })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Desarrollador *</label>
                    <Input
                      placeholder="Rockstar North"
                      value={newGame.developer}
                      onChange={(e) => setNewGame({ ...newGame, developer: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Publicador *</label>
                    <Input
                      placeholder="Rockstar Games"
                      value={newGame.publisher}
                      onChange={(e) => setNewGame({ ...newGame, publisher: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Fecha de lanzamiento *</label>
                    <Input
                      type="date"
                      value={newGame.releaseDate}
                      onChange={(e) => setNewGame({ ...newGame, releaseDate: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Versión *</label>
                    <Input
                      placeholder="1.0.0"
                      value={newGame.version}
                      onChange={(e) => setNewGame({ ...newGame, version: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Idiomas *</label>
                    <Input
                      placeholder="Español, Inglés"
                      value={newGame.languages}
                      onChange={(e) => setNewGame({ ...newGame, languages: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">SO *</label>
                    <Input
                      placeholder="Windows 10 64-bit"
                      value={newGame.os}
                      onChange={(e) => setNewGame({ ...newGame, os: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Procesador *</label>
                    <Input
                      placeholder="Intel i5-8400 / Ryzen 5 1600"
                      value={newGame.processor}
                      onChange={(e) => setNewGame({ ...newGame, processor: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Memoria (RAM) *</label>
                    <Input
                      placeholder="8 GB"
                      value={newGame.memory}
                      onChange={(e) => setNewGame({ ...newGame, memory: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Gráficos *</label>
                    <Input
                      placeholder="GTX 1060 / RX 580"
                      value={newGame.graphics}
                      onChange={(e) => setNewGame({ ...newGame, graphics: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground">Almacenamiento *</label>
                  <Input
                    placeholder="90 GB de espacio libre"
                    value={newGame.storage}
                    onChange={(e) => setNewGame({ ...newGame, storage: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground">Tags (coma)</label>
                    <Input
                      placeholder="mundo abierto, shooter"
                      value={newGame.tags}
                      onChange={(e) => setNewGame({ ...newGame, tags: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground">Galería (una URL por línea o separadas por coma)</label>
                    <Textarea
                      placeholder={"https://ejemplo.com/img1.jpg\nhttps://ejemplo.com/img2.jpg"}
                      value={newGame.galleryInput}
                      onChange={(e) => setNewGame({ ...newGame, galleryInput: e.target.value })}
                    />
                  </div>
                </div>

                <Button 
                  onClick={addGame} 
                  disabled={loading}
                  className="w-full md:w-auto"
                >
                  {loading ? 'Agregando...' : 'Agregar Juego'}
                </Button>

                <p className="text-xs text-muted-foreground">Los campos marcados con * son obligatorios.</p>
              </CardContent>
            </Card>

            {/* Games List */}
            <Card>
              <CardHeader>
                <CardTitle>Juegos Existentes ({games.length})</CardTitle>
                <CardDescription>
                  Lista de todos los juegos en la base de datos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {games.map((game) => (
                    <div key={game.id} className="border border-border rounded-lg p-4 space-y-3">
                      <div className="aspect-[193/288] relative overflow-hidden rounded-lg">
                        <img 
                          src={game.coverUrl} 
                          alt={game.title}
                          className="object-cover w-full h-full"
                        />
                        <Badge 
                          className={`absolute top-2 right-2 ${
                            game.status === 'nuevo' ? 'bg-green-600' : game.status === 'actualizado' ? 'bg-orange-600' : 'bg-blue-600'
                          }`}
                        >
                          {game.status}
                        </Badge>
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-foreground truncate">{game.title}</h3>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                          <span className="flex items-center gap-1">
                            <Download className="h-3 w-3" />
                            {game.downloads.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {game.views.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => deleteGame(game.id)}
                        disabled={loading}
                        className="w-full"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Eliminar
                      </Button>
                    </div>
                  ))}
                </div>

                {games.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No hay juegos agregados aún
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="collections" className="space-y-6">
            {/* Add Collection Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Agregar Nueva Colección
                </CardTitle>
                <CardDescription>
                  Crea una nueva colección de juegos
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground">Nombre *</label>
                  <Input
                    placeholder="Ej: Resident Evil"
                    value={newCollection.name}
                    onChange={(e) => setNewCollection({ ...newCollection, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground">Descripción</label>
                  <Textarea
                    placeholder="Descripción de la colección..."
                    value={newCollection.description}
                    onChange={(e) => setNewCollection({ ...newCollection, description: e.target.value })}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground">URL de Miniatura *</label>
                  <Input
                    placeholder="https://ejemplo.com/imagen.jpg"
                    value={newCollection.thumbnailUrl}
                    onChange={(e) => setNewCollection({ ...newCollection, thumbnailUrl: e.target.value })}
                  />
                </div>

                <Button 
                  onClick={addCollection} 
                  disabled={loading}
                  className="w-full md:w-auto"
                >
                  {loading ? 'Agregando...' : 'Agregar Colección'}
                </Button>
              </CardContent>
            </Card>

            {/* Collections List */}
            <Card>
              <CardHeader>
                <CardTitle>Colecciones Existentes ({collections.length})</CardTitle>
                <CardDescription>
                  Lista de todas las colecciones en la base de datos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {collections.map((collection) => (
                    <div key={collection.id} className="border border-border rounded-lg p-4 space-y-3">
                      <div className="aspect-video relative overflow-hidden rounded-lg">
                        <img 
                          src={collection.thumbnailUrl} 
                          alt={collection.name}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      
                      <div>
                        <h3 className="font-semibold text-foreground">{collection.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {collection.description}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2">
                          <Eye className="h-3 w-3" />
                          {collection.views.toLocaleString()} vistas
                        </div>
                      </div>

                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => deleteCollection(collection.id)}
                        disabled={loading}
                        className="w-full"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Eliminar
                      </Button>
                    </div>
                  ))}
                </div>

                {collections.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No hay colecciones agregadas aún
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}