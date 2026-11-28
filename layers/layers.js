ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:9377").setExtent([4792770.388354, 2650623.297584, 4811617.702623, 2670357.207821]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ZONA_ESTUDIOshp_zona_estudio_1 = new ol.format.GeoJSON();
var features_ZONA_ESTUDIOshp_zona_estudio_1 = format_ZONA_ESTUDIOshp_zona_estudio_1.readFeatures(json_ZONA_ESTUDIOshp_zona_estudio_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_ZONA_ESTUDIOshp_zona_estudio_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZONA_ESTUDIOshp_zona_estudio_1.addFeatures(features_ZONA_ESTUDIOshp_zona_estudio_1);
var lyr_ZONA_ESTUDIOshp_zona_estudio_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZONA_ESTUDIOshp_zona_estudio_1, 
                style: style_ZONA_ESTUDIOshp_zona_estudio_1,
                popuplayertitle: 'ZONA_ESTUDIO — shp_zona_estudio',
                interactive: true,
                title: '<img src="styles/legend/ZONA_ESTUDIOshp_zona_estudio_1.png" /> ZONA_ESTUDIO — shp_zona_estudio'
            });
var format_VIAS_TERCIARIAS_1978_2 = new ol.format.GeoJSON();
var features_VIAS_TERCIARIAS_1978_2 = format_VIAS_TERCIARIAS_1978_2.readFeatures(json_VIAS_TERCIARIAS_1978_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_VIAS_TERCIARIAS_1978_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VIAS_TERCIARIAS_1978_2.addFeatures(features_VIAS_TERCIARIAS_1978_2);
var lyr_VIAS_TERCIARIAS_1978_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VIAS_TERCIARIAS_1978_2, 
                style: style_VIAS_TERCIARIAS_1978_2,
                popuplayertitle: 'VIAS_TERCIARIAS_1978',
                interactive: true,
    title: 'VIAS_TERCIARIAS_1978<br />\
    <img src="styles/legend/VIAS_TERCIARIAS_1978_2_0.png" /> 1978<br />\
    <img src="styles/legend/VIAS_TERCIARIAS_1978_2_1.png" /> 1985<br />\
    <img src="styles/legend/VIAS_TERCIARIAS_1978_2_2.png" /> 1990<br />\
    <img src="styles/legend/VIAS_TERCIARIAS_1978_2_3.png" /> 2000<br />\
    <img src="styles/legend/VIAS_TERCIARIAS_1978_2_4.png" /> 2008<br />\
    <img src="styles/legend/VIAS_TERCIARIAS_1978_2_5.png" /> 2011<br />\
    <img src="styles/legend/VIAS_TERCIARIAS_1978_2_6.png" /> 2014<br />\
    <img src="styles/legend/VIAS_TERCIARIAS_1978_2_7.png" /> 2018<br />\
    <img src="styles/legend/VIAS_TERCIARIAS_1978_2_8.png" /> <br />' });
var format_VIAS_SECUNDARIAS_1978_3 = new ol.format.GeoJSON();
var features_VIAS_SECUNDARIAS_1978_3 = format_VIAS_SECUNDARIAS_1978_3.readFeatures(json_VIAS_SECUNDARIAS_1978_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_VIAS_SECUNDARIAS_1978_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VIAS_SECUNDARIAS_1978_3.addFeatures(features_VIAS_SECUNDARIAS_1978_3);
var lyr_VIAS_SECUNDARIAS_1978_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VIAS_SECUNDARIAS_1978_3, 
                style: style_VIAS_SECUNDARIAS_1978_3,
                popuplayertitle: 'VIAS_SECUNDARIAS_1978',
                interactive: true,
    title: 'VIAS_SECUNDARIAS_1978<br />\
    <img src="styles/legend/VIAS_SECUNDARIAS_1978_3_0.png" /> 1978<br />\
    <img src="styles/legend/VIAS_SECUNDARIAS_1978_3_1.png" /> 1985<br />\
    <img src="styles/legend/VIAS_SECUNDARIAS_1978_3_2.png" /> 1990<br />\
    <img src="styles/legend/VIAS_SECUNDARIAS_1978_3_3.png" /> 2000<br />\
    <img src="styles/legend/VIAS_SECUNDARIAS_1978_3_4.png" /> 2008<br />\
    <img src="styles/legend/VIAS_SECUNDARIAS_1978_3_5.png" /> 2011<br />\
    <img src="styles/legend/VIAS_SECUNDARIAS_1978_3_6.png" /> 2014<br />\
    <img src="styles/legend/VIAS_SECUNDARIAS_1978_3_7.png" /> 2018<br />\
    <img src="styles/legend/VIAS_SECUNDARIAS_1978_3_8.png" /> <br />' });
var format_VIAS_PRIMARIAS_1978_4 = new ol.format.GeoJSON();
var features_VIAS_PRIMARIAS_1978_4 = format_VIAS_PRIMARIAS_1978_4.readFeatures(json_VIAS_PRIMARIAS_1978_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_VIAS_PRIMARIAS_1978_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VIAS_PRIMARIAS_1978_4.addFeatures(features_VIAS_PRIMARIAS_1978_4);
var lyr_VIAS_PRIMARIAS_1978_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VIAS_PRIMARIAS_1978_4, 
                style: style_VIAS_PRIMARIAS_1978_4,
                popuplayertitle: 'VIAS_PRIMARIAS_1978',
                interactive: true,
    title: 'VIAS_PRIMARIAS_1978<br />\
    <img src="styles/legend/VIAS_PRIMARIAS_1978_4_0.png" /> 1978<br />\
    <img src="styles/legend/VIAS_PRIMARIAS_1978_4_1.png" /> 1985<br />\
    <img src="styles/legend/VIAS_PRIMARIAS_1978_4_2.png" /> 1990<br />\
    <img src="styles/legend/VIAS_PRIMARIAS_1978_4_3.png" /> 2000<br />\
    <img src="styles/legend/VIAS_PRIMARIAS_1978_4_4.png" /> 2008<br />\
    <img src="styles/legend/VIAS_PRIMARIAS_1978_4_5.png" /> 2011<br />\
    <img src="styles/legend/VIAS_PRIMARIAS_1978_4_6.png" /> 2014<br />\
    <img src="styles/legend/VIAS_PRIMARIAS_1978_4_7.png" /> 2018<br />\
    <img src="styles/legend/VIAS_PRIMARIAS_1978_4_8.png" /> <br />' });
var format_Z_INUNDACION_1978_5 = new ol.format.GeoJSON();
var features_Z_INUNDACION_1978_5 = format_Z_INUNDACION_1978_5.readFeatures(json_Z_INUNDACION_1978_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_Z_INUNDACION_1978_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Z_INUNDACION_1978_5.addFeatures(features_Z_INUNDACION_1978_5);
var lyr_Z_INUNDACION_1978_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Z_INUNDACION_1978_5, 
                style: style_Z_INUNDACION_1978_5,
                popuplayertitle: 'Z_INUNDACION_1978',
                interactive: true,
    title: 'Z_INUNDACION_1978<br />\
    <img src="styles/legend/Z_INUNDACION_1978_5_0.png" /> 1978<br />\
    <img src="styles/legend/Z_INUNDACION_1978_5_1.png" /> 1985<br />\
    <img src="styles/legend/Z_INUNDACION_1978_5_2.png" /> 1990<br />\
    <img src="styles/legend/Z_INUNDACION_1978_5_3.png" /> 2000<br />\
    <img src="styles/legend/Z_INUNDACION_1978_5_4.png" /> 2008<br />\
    <img src="styles/legend/Z_INUNDACION_1978_5_5.png" /> 2011<br />\
    <img src="styles/legend/Z_INUNDACION_1978_5_6.png" /> 2014<br />\
    <img src="styles/legend/Z_INUNDACION_1978_5_7.png" /> 2018<br />\
    <img src="styles/legend/Z_INUNDACION_1978_5_8.png" /> <br />' });
var format_RIO_1978_6 = new ol.format.GeoJSON();
var features_RIO_1978_6 = format_RIO_1978_6.readFeatures(json_RIO_1978_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_RIO_1978_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RIO_1978_6.addFeatures(features_RIO_1978_6);
var lyr_RIO_1978_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RIO_1978_6, 
                style: style_RIO_1978_6,
                popuplayertitle: 'RIO_1978',
                interactive: true,
    title: 'RIO_1978<br />\
    <img src="styles/legend/RIO_1978_6_0.png" /> 1978<br />\
    <img src="styles/legend/RIO_1978_6_1.png" /> 1985<br />\
    <img src="styles/legend/RIO_1978_6_2.png" /> 1990<br />\
    <img src="styles/legend/RIO_1978_6_3.png" /> 2000<br />\
    <img src="styles/legend/RIO_1978_6_4.png" /> 2008<br />\
    <img src="styles/legend/RIO_1978_6_5.png" /> 2011<br />\
    <img src="styles/legend/RIO_1978_6_6.png" /> 2014<br />\
    <img src="styles/legend/RIO_1978_6_7.png" /> 2018<br />\
    <img src="styles/legend/RIO_1978_6_8.png" /> <br />' });
var format_ISLOTES_1978_7 = new ol.format.GeoJSON();
var features_ISLOTES_1978_7 = format_ISLOTES_1978_7.readFeatures(json_ISLOTES_1978_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_ISLOTES_1978_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ISLOTES_1978_7.addFeatures(features_ISLOTES_1978_7);
var lyr_ISLOTES_1978_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ISLOTES_1978_7, 
                style: style_ISLOTES_1978_7,
                popuplayertitle: 'ISLOTES_1978',
                interactive: true,
    title: 'ISLOTES_1978<br />\
    <img src="styles/legend/ISLOTES_1978_7_0.png" /> 1978<br />\
    <img src="styles/legend/ISLOTES_1978_7_1.png" /> 1985<br />\
    <img src="styles/legend/ISLOTES_1978_7_2.png" /> 1990<br />\
    <img src="styles/legend/ISLOTES_1978_7_3.png" /> 2000<br />\
    <img src="styles/legend/ISLOTES_1978_7_4.png" /> 2008<br />\
    <img src="styles/legend/ISLOTES_1978_7_5.png" /> 2011<br />\
    <img src="styles/legend/ISLOTES_1978_7_6.png" /> 2014<br />\
    <img src="styles/legend/ISLOTES_1978_7_7.png" /> 2018<br />\
    <img src="styles/legend/ISLOTES_1978_7_8.png" /> <br />' });
var format_MANZANASproyecto_sig_historico__manzanas_8 = new ol.format.GeoJSON();
var features_MANZANASproyecto_sig_historico__manzanas_8 = format_MANZANASproyecto_sig_historico__manzanas_8.readFeatures(json_MANZANASproyecto_sig_historico__manzanas_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_MANZANASproyecto_sig_historico__manzanas_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MANZANASproyecto_sig_historico__manzanas_8.addFeatures(features_MANZANASproyecto_sig_historico__manzanas_8);
var lyr_MANZANASproyecto_sig_historico__manzanas_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MANZANASproyecto_sig_historico__manzanas_8, 
                style: style_MANZANASproyecto_sig_historico__manzanas_8,
                popuplayertitle: 'MANZANAS — proyecto_sig_historico__manzanas',
                interactive: true,
                title: '<img src="styles/legend/MANZANASproyecto_sig_historico__manzanas_8.png" /> MANZANAS — proyecto_sig_historico__manzanas'
            });
var format_CUERPOS_1978_9 = new ol.format.GeoJSON();
var features_CUERPOS_1978_9 = format_CUERPOS_1978_9.readFeatures(json_CUERPOS_1978_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_CUERPOS_1978_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CUERPOS_1978_9.addFeatures(features_CUERPOS_1978_9);
var lyr_CUERPOS_1978_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CUERPOS_1978_9, 
                style: style_CUERPOS_1978_9,
                popuplayertitle: 'CUERPOS_1978',
                interactive: true,
    title: 'CUERPOS_1978<br />\
    <img src="styles/legend/CUERPOS_1978_9_0.png" /> 1978<br />\
    <img src="styles/legend/CUERPOS_1978_9_1.png" /> 1985<br />\
    <img src="styles/legend/CUERPOS_1978_9_2.png" /> 1990<br />\
    <img src="styles/legend/CUERPOS_1978_9_3.png" /> 2000<br />\
    <img src="styles/legend/CUERPOS_1978_9_4.png" /> 2008<br />\
    <img src="styles/legend/CUERPOS_1978_9_5.png" /> 2011<br />\
    <img src="styles/legend/CUERPOS_1978_9_6.png" /> 2014<br />\
    <img src="styles/legend/CUERPOS_1978_9_7.png" /> 2018<br />\
    <img src="styles/legend/CUERPOS_1978_9_8.png" /> <br />' });
var format_ZONAS_VERDES_1978_10 = new ol.format.GeoJSON();
var features_ZONAS_VERDES_1978_10 = format_ZONAS_VERDES_1978_10.readFeatures(json_ZONAS_VERDES_1978_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:9377'});
var jsonSource_ZONAS_VERDES_1978_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZONAS_VERDES_1978_10.addFeatures(features_ZONAS_VERDES_1978_10);
var lyr_ZONAS_VERDES_1978_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZONAS_VERDES_1978_10, 
                style: style_ZONAS_VERDES_1978_10,
                popuplayertitle: 'ZONAS_VERDES_1978',
                interactive: true,
    title: 'ZONAS_VERDES_1978<br />\
    <img src="styles/legend/ZONAS_VERDES_1978_10_0.png" /> 1978<br />\
    <img src="styles/legend/ZONAS_VERDES_1978_10_1.png" /> 1985<br />\
    <img src="styles/legend/ZONAS_VERDES_1978_10_2.png" /> 1990<br />\
    <img src="styles/legend/ZONAS_VERDES_1978_10_3.png" /> 2000<br />\
    <img src="styles/legend/ZONAS_VERDES_1978_10_4.png" /> 2008<br />\
    <img src="styles/legend/ZONAS_VERDES_1978_10_5.png" /> 2011<br />\
    <img src="styles/legend/ZONAS_VERDES_1978_10_6.png" /> 2014<br />\
    <img src="styles/legend/ZONAS_VERDES_1978_10_7.png" /> 2018<br />\
    <img src="styles/legend/ZONAS_VERDES_1978_10_8.png" /> <br />' });
var group_1978 = new ol.layer.Group({
                                layers: [lyr_ZONA_ESTUDIOshp_zona_estudio_1,lyr_VIAS_TERCIARIAS_1978_2,lyr_VIAS_SECUNDARIAS_1978_3,lyr_VIAS_PRIMARIAS_1978_4,lyr_Z_INUNDACION_1978_5,lyr_RIO_1978_6,lyr_ISLOTES_1978_7,lyr_MANZANASproyecto_sig_historico__manzanas_8,lyr_CUERPOS_1978_9,lyr_ZONAS_VERDES_1978_10,],
                                fold: 'open',
                                title: '1978'});

lyr_OpenStreetMap_0.setVisible(true);lyr_ZONA_ESTUDIOshp_zona_estudio_1.setVisible(true);lyr_VIAS_TERCIARIAS_1978_2.setVisible(true);lyr_VIAS_SECUNDARIAS_1978_3.setVisible(true);lyr_VIAS_PRIMARIAS_1978_4.setVisible(true);lyr_Z_INUNDACION_1978_5.setVisible(true);lyr_RIO_1978_6.setVisible(true);lyr_ISLOTES_1978_7.setVisible(true);lyr_MANZANASproyecto_sig_historico__manzanas_8.setVisible(true);lyr_CUERPOS_1978_9.setVisible(true);lyr_ZONAS_VERDES_1978_10.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,group_1978];
lyr_ZONA_ESTUDIOshp_zona_estudio_1.set('fieldAliases', {'fid': 'fid', 'Id': 'Id', 'Zona': 'Zona', });
lyr_VIAS_TERCIARIAS_1978_2.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'MUNICIPIO': 'MUNICIPIO', 'ANIO': 'AÑO DE REGISTRO', 'Shape_Length': 'LONGITUD (METROS)', });
lyr_VIAS_SECUNDARIAS_1978_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NOMBRE': 'NOMBRE DE LA VÍA ', 'ESTADO': 'ESTADO DE LA VÍA', 'MANTENIMIENTO': 'MANTENIMIENTO', 'MANTENIMIENTOS': 'REGISTRO DE MANTENIMIENTOS', 'ANIO': 'AÑO DE REGISTRO', 'Shape_Length': 'LONGITUD (METROS)', });
lyr_VIAS_PRIMARIAS_1978_4.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'ESTADO': 'ESTADO DE LA VÍA', 'MANTENIMIENTO': 'MANTENIMIENTO', 'NOMBRE': 'NOMBRE DE LA VÍA', 'OBSERVACIONES': 'OBSERVACIONES', 'NOMBRES': 'NOMBRE REGISTRADO', 'OBSERVACION': 'OBSERVACIÓN ADICIONAL', 'ANIO': 'AÑO DE REGISTRO', 'Shape_Length': 'LONGITUD (METROS) ', });
lyr_Z_INUNDACION_1978_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'ANIO': 'AÑO DE REGISTRO', 'Shape_Length': 'PERIMETRO (METROS)', 'Shape_Area': 'ÁREA (M^2)', });
lyr_RIO_1978_6.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'NOMBRE': 'NOMBRE DEL CUERPO DE AGUA ', 'OBSERVACIONES': 'OBSERVACIONES', 'FUENTE': 'FUENTE DE INFORMACIÓN', 'ANIO': 'AÑO DE REGISTRO', 'Shape_Length': 'LONGITUD (METROS)', 'Shape_Area': 'ÁREA (M^2)', });
lyr_ISLOTES_1978_7.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'ANIO': 'AÑO DE REGISTRO', 'Shape_Length': 'PERÍMETRO (METROS)', 'Shape_Area': 'ÁREA (M^2)', });
lyr_MANZANASproyecto_sig_historico__manzanas_8.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'ACCESO_SERVICIO_DE_ELECTRICIDAD': 'ACCESO_SERVICIO_DE_ELECTRICIDAD', 'ACCESO_SERVICIO_DE_AGUA': 'ACCESO_SERVICIO_DE_AGUA', 'ACCESO_SERVICIO_DE_GAS': 'ACCESO_SERVICIO_DE_GAS', 'ANIO': 'ANIO', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_CUERPOS_1978_9.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'SEQUIA': 'PRESENCIA DE SEQUÍA', 'LIMPIEZA': 'REGISTRO DE LIMPIEZA', 'ANIO': 'AÑO DE REGISTRO', 'Shape_Length': 'LONGITUD (METROS)', 'Shape_Area': 'ÁREA (M^2)', });
lyr_ZONAS_VERDES_1978_10.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'TIPO': 'TIPO DE COBERTURA VEGETAL', 'ALTURA': 'ALTURA (METROS)', 'LOCACIÓN': 'LOCALIZACIÓN', 'ANIO': 'AÑO DE REGISTRO', 'Shape_Length': 'Shape_Length', 'Shape_Area': 'Shape_Area', });
lyr_ZONA_ESTUDIOshp_zona_estudio_1.set('fieldImages', {'fid': 'TextEdit', 'Id': 'Range', 'Zona': 'TextEdit', });
lyr_VIAS_TERCIARIAS_1978_2.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'MUNICIPIO': 'TextEdit', 'ANIO': 'Range', 'Shape_Length': 'TextEdit', });
lyr_VIAS_SECUNDARIAS_1978_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NOMBRE': 'TextEdit', 'ESTADO': 'TextEdit', 'MANTENIMIENTO': 'Range', 'MANTENIMIENTOS': 'TextEdit', 'ANIO': 'Range', 'Shape_Length': 'TextEdit', });
lyr_VIAS_PRIMARIAS_1978_4.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'ESTADO': 'TextEdit', 'MANTENIMIENTO': 'TextEdit', 'NOMBRE': 'Range', 'OBSERVACIONES': 'Range', 'NOMBRES': 'TextEdit', 'OBSERVACION': 'TextEdit', 'ANIO': 'Range', 'Shape_Length': 'TextEdit', });
lyr_Z_INUNDACION_1978_5.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'ANIO': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_RIO_1978_6.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'NOMBRE': 'TextEdit', 'OBSERVACIONES': 'TextEdit', 'FUENTE': 'TextEdit', 'ANIO': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_ISLOTES_1978_7.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'ANIO': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_MANZANASproyecto_sig_historico__manzanas_8.set('fieldImages', {'fid': '', 'OBJECTID': '', 'ACCESO_SERVICIO_DE_ELECTRICIDAD': '', 'ACCESO_SERVICIO_DE_AGUA': '', 'ACCESO_SERVICIO_DE_GAS': '', 'ANIO': '', 'Shape_Length': '', 'Shape_Area': '', });
lyr_CUERPOS_1978_9.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'SEQUIA': 'TextEdit', 'LIMPIEZA': 'Range', 'ANIO': 'TextEdit', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_ZONAS_VERDES_1978_10.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'TIPO': 'TextEdit', 'ALTURA': 'TextEdit', 'LOCACIÓN': 'TextEdit', 'ANIO': 'Range', 'Shape_Length': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_ZONA_ESTUDIOshp_zona_estudio_1.set('fieldLabels', {'fid': 'no label', 'Id': 'no label', 'Zona': 'no label', });
lyr_VIAS_TERCIARIAS_1978_2.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'MUNICIPIO': 'no label', 'ANIO': 'no label', 'Shape_Length': 'no label', });
lyr_VIAS_SECUNDARIAS_1978_3.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NOMBRE': 'no label', 'ESTADO': 'no label', 'MANTENIMIENTO': 'no label', 'MANTENIMIENTOS': 'no label', 'ANIO': 'no label', 'Shape_Length': 'no label', });
lyr_VIAS_PRIMARIAS_1978_4.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'ESTADO': 'no label', 'MANTENIMIENTO': 'no label', 'NOMBRE': 'no label', 'OBSERVACIONES': 'no label', 'NOMBRES': 'no label', 'OBSERVACION': 'no label', 'ANIO': 'no label', 'Shape_Length': 'no label', });
lyr_Z_INUNDACION_1978_5.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'ANIO': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_RIO_1978_6.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'NOMBRE': 'no label', 'OBSERVACIONES': 'no label', 'FUENTE': 'no label', 'ANIO': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_ISLOTES_1978_7.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'ANIO': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_MANZANASproyecto_sig_historico__manzanas_8.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'ACCESO_SERVICIO_DE_ELECTRICIDAD': 'no label', 'ACCESO_SERVICIO_DE_AGUA': 'no label', 'ACCESO_SERVICIO_DE_GAS': 'no label', 'ANIO': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_CUERPOS_1978_9.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'SEQUIA': 'no label', 'LIMPIEZA': 'no label', 'ANIO': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_ZONAS_VERDES_1978_10.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'TIPO': 'no label', 'ALTURA': 'no label', 'LOCACIÓN': 'no label', 'ANIO': 'no label', 'Shape_Length': 'no label', 'Shape_Area': 'no label', });
lyr_ZONAS_VERDES_1978_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});