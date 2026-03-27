var wms_layers = [];

var format_Manzanas_0 = new ol.format.GeoJSON();
var features_Manzanas_0 = format_Manzanas_0.readFeatures(json_Manzanas_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Manzanas_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Manzanas_0.addFeatures(features_Manzanas_0);
var lyr_Manzanas_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Manzanas_0, 
                style: style_Manzanas_0,
                popuplayertitle: 'Manzanas',
                interactive: false,
                title: '<img src="styles/legend/Manzanas_0.png" /> Manzanas'
            });
var format_reastechadas_1 = new ol.format.GeoJSON();
var features_reastechadas_1 = format_reastechadas_1.readFeatures(json_reastechadas_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reastechadas_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reastechadas_1.addFeatures(features_reastechadas_1);
var lyr_reastechadas_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reastechadas_1, 
                style: style_reastechadas_1,
                popuplayertitle: 'áreas techadas',
                interactive: false,
                title: '<img src="styles/legend/reastechadas_1.png" /> áreas techadas'
            });
var format_Parques_2 = new ol.format.GeoJSON();
var features_Parques_2 = format_Parques_2.readFeatures(json_Parques_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parques_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parques_2.addFeatures(features_Parques_2);
var lyr_Parques_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parques_2, 
                style: style_Parques_2,
                popuplayertitle: 'Parques',
                interactive: true,
                title: '<img src="styles/legend/Parques_2.png" /> Parques'
            });
var format_red_vial_3 = new ol.format.GeoJSON();
var features_red_vial_3 = format_red_vial_3.readFeatures(json_red_vial_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_red_vial_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_red_vial_3.addFeatures(features_red_vial_3);
var lyr_red_vial_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_red_vial_3, 
                style: style_red_vial_3,
                popuplayertitle: 'red_vial',
                interactive: true,
    title: 'red_vial<br />\
    <img src="styles/legend/red_vial_3_0.png" /> Vía Local Preferencial<br />\
    <img src="styles/legend/red_vial_3_1.png" /> Vía Local Secundaria<br />\
    <img src="styles/legend/red_vial_3_2.png" /> Metropolitana<br />' });

lyr_Manzanas_0.setVisible(true);lyr_reastechadas_1.setVisible(true);lyr_Parques_2.setVisible(true);lyr_red_vial_3.setVisible(true);
var layersList = [lyr_Manzanas_0,lyr_reastechadas_1,lyr_Parques_2,lyr_red_vial_3];
lyr_Manzanas_0.set('fieldAliases', {'AREA': 'AREA', 'SECTORES': 'SECTORES', });
lyr_reastechadas_1.set('fieldAliases', {'FID': 'FID', });
lyr_Parques_2.set('fieldAliases', {'sector': 'sector', 'NOMBRE': 'NOMBRE', 'ÁREA': 'ÁREA', 'ATU': 'ATU', 'MF SOPORTE': 'MF SOPORTE', 'MF ÁREAS': 'MF ÁREAS', 'MF OU': 'MF OU', 'MF RECREAT': 'MF RECREAT', 'MF COMERCI': 'MF COMERCI', });
lyr_red_vial_3.set('fieldAliases', {'COMPETENCI': 'COMPETENCI', 'NOMBRE_FIN': 'NOMBRE_FIN', 'CATEGORÍA': 'CATEGORÍA', 'CLASIFIC': 'CLASIFIC', 'TRAMO': 'TRAMO', 'CÓDIGO': 'CÓDIGO', 'ANCHO': 'ANCHO', 'FRANJAS': 'FRANJAS', });
lyr_Manzanas_0.set('fieldImages', {'AREA': 'TextEdit', 'SECTORES': 'TextEdit', });
lyr_reastechadas_1.set('fieldImages', {'FID': 'TextEdit', });
lyr_Parques_2.set('fieldImages', {'sector': 'TextEdit', 'NOMBRE': 'TextEdit', 'ÁREA': 'TextEdit', 'ATU': 'TextEdit', 'MF SOPORTE': 'TextEdit', 'MF ÁREAS': 'TextEdit', 'MF OU': 'TextEdit', 'MF RECREAT': 'TextEdit', 'MF COMERCI': 'TextEdit', });
lyr_red_vial_3.set('fieldImages', {'COMPETENCI': 'TextEdit', 'NOMBRE_FIN': 'TextEdit', 'CATEGORÍA': 'TextEdit', 'CLASIFIC': 'TextEdit', 'TRAMO': 'TextEdit', 'CÓDIGO': 'TextEdit', 'ANCHO': 'TextEdit', 'FRANJAS': 'TextEdit', });
lyr_Manzanas_0.set('fieldLabels', {'AREA': 'no label', 'SECTORES': 'no label', });
lyr_reastechadas_1.set('fieldLabels', {'FID': 'no label', });
lyr_Parques_2.set('fieldLabels', {'sector': 'header label - visible with data', 'NOMBRE': 'header label - visible with data', 'ÁREA': 'header label - visible with data', 'ATU': 'header label - visible with data', 'MF SOPORTE': 'header label - visible with data', 'MF ÁREAS': 'header label - visible with data', 'MF OU': 'header label - visible with data', 'MF RECREAT': 'header label - visible with data', 'MF COMERCI': 'header label - visible with data', });
lyr_red_vial_3.set('fieldLabels', {'COMPETENCI': 'hidden field', 'NOMBRE_FIN': 'header label - visible with data', 'CATEGORÍA': 'header label - visible with data', 'CLASIFIC': 'hidden field', 'TRAMO': 'header label - visible with data', 'CÓDIGO': 'header label - visible with data', 'ANCHO': 'header label - visible with data', 'FRANJAS': 'header label - visible with data', });
lyr_red_vial_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});