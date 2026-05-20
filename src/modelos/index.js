import Usuario from './Usuario.js';
import planSuscripcion from './planSuscripcion.js';
import Artista from './artista.js';
import Album from './album.js';
import Cancion from './cancion.js';
import Playlist from './playlist.js';
import Reproduccion from './reproduccion.js';
import Genero from './genero.js';

planSuscripcion.hasMany(Usuario);
Usuario.belongsTo(planSuscripcion);

Genero.hasMany(Cancion);
Cancion.belongsTo(Genero);

Album.hasMany(Cancion);
Cancion.belongsTo(Album);

Usuario.hasMany(Playlist);
Playlist.belongsTo(Usuario);

Usuario.hasMany(Reproduccion);
Reproduccion.belongsTo(Cancion);

Cancion.hasMany(Reproduccion);
Reproduccion.belongsTo(Cancion);

// Muchos

Cancion.belongsToMany(Artista, {
    through: 'CancionArtista'
});

Artista.belongsToMany(Cancion, {
    through: 'CancionArtista'
});

Album.belongsToMany(Artista, {
    through: 'AlbumArtista'
});

Artista.belongsToMany(Album, {
    through: 'AlbumArtista'
});

Playlist.belongsToMany(Cancion, {
    through: 'PlaylistCancion'
});

Cancion.belongsToMany(Playlist, {
    through: 'PlaylistCancion'
});

export {
    Usuario,
    planSuscripcion,
    Artista,
    Album,
    Cancion,
    Playlist,
    Reproduccion,
    Genero
};
