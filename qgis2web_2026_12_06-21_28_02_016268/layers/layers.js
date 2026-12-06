var wms_layers = [];

var lyr_OSMStandard_0 = new ol.layer.Tile({
    'title': 'Esri Light Gray',
    'type': 'base',
    'opacity': 1.000000,
    source: new ol.source.XYZ({
        attributions: ' &middot; <a href="https://www.esri.com/">Esri, HERE, Garmin, © OpenStreetMap contributors</a>',
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
    })
});

var format_SaranaKebudayaandanRekreasi_0 = new ol.format.GeoJSON();
var features_SaranaKebudayaandanRekreasi_0 = format_SaranaKebudayaandanRekreasi_0.readFeatures(json_SaranaKebudayaandanRekreasi_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaranaKebudayaandanRekreasi_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaranaKebudayaandanRekreasi_0.addFeatures(features_SaranaKebudayaandanRekreasi_0);
var lyr_SaranaKebudayaandanRekreasi_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaranaKebudayaandanRekreasi_0, 
                style: style_SaranaKebudayaandanRekreasi_0,
                popuplayertitle: 'Sarana Kebudayaan dan Rekreasi',
                interactive: true,
    title: 'Sarana Kebudayaan dan Rekreasi<br />\
    <img src="styles/legend/SaranaKebudayaandanRekreasi_0_0.png" /> BALAI<br />\
    <img src="styles/legend/SaranaKebudayaandanRekreasi_0_1.png" /> BUDAYA<br />\
    <img src="styles/legend/SaranaKebudayaandanRekreasi_0_2.png" /> GSG<br />\
    <img src="styles/legend/SaranaKebudayaandanRekreasi_0_3.png" /> PERPUS<br />' });
var format_SaranaKesehatan_1 = new ol.format.GeoJSON();
var features_SaranaKesehatan_1 = format_SaranaKesehatan_1.readFeatures(json_SaranaKesehatan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaranaKesehatan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaranaKesehatan_1.addFeatures(features_SaranaKesehatan_1);
var lyr_SaranaKesehatan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaranaKesehatan_1, 
                style: style_SaranaKesehatan_1,
                popuplayertitle: 'Sarana Kesehatan',
                interactive: true,
    title: 'Sarana Kesehatan<br />\
    <img src="styles/legend/SaranaKesehatan_1_0.png" /> APOTEK<br />\
    <img src="styles/legend/SaranaKesehatan_1_1.png" /> BIDAN<br />\
    <img src="styles/legend/SaranaKesehatan_1_2.png" /> KLINIK<br />\
    <img src="styles/legend/SaranaKesehatan_1_3.png" /> LAB<br />\
    <img src="styles/legend/SaranaKesehatan_1_4.png" /> POSKESDES<br />\
    <img src="styles/legend/SaranaKesehatan_1_5.png" /> POSYANDU<br />\
    <img src="styles/legend/SaranaKesehatan_1_6.png" /> PRAKTIK<br />\
    <img src="styles/legend/SaranaKesehatan_1_7.png" /> PRAKTIK_SP<br />\
    <img src="styles/legend/SaranaKesehatan_1_8.png" /> PUSKESMAS<br />\
    <img src="styles/legend/SaranaKesehatan_1_9.png" /> PUSTU<br />\
    <img src="styles/legend/SaranaKesehatan_1_10.png" /> RS<br />' });
var format_SaranaPemerintahan_2 = new ol.format.GeoJSON();
var features_SaranaPemerintahan_2 = format_SaranaPemerintahan_2.readFeatures(json_SaranaPemerintahan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaranaPemerintahan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaranaPemerintahan_2.addFeatures(features_SaranaPemerintahan_2);
var lyr_SaranaPemerintahan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaranaPemerintahan_2, 
                style: style_SaranaPemerintahan_2,
                popuplayertitle: 'Sarana Pemerintahan',
                interactive: true,
    title: 'Sarana Pemerintahan<br />\
    <img src="styles/legend/SaranaPemerintahan_2_0.png" /> DAMKAR<br />\
    <img src="styles/legend/SaranaPemerintahan_2_1.png" /> KANTORDESA<br />\
    <img src="styles/legend/SaranaPemerintahan_2_2.png" /> KANTORKEC<br />\
    <img src="styles/legend/SaranaPemerintahan_2_3.png" /> PELAYANAN<br />\
    <img src="styles/legend/SaranaPemerintahan_2_4.png" /> POLISI<br />\
    <img src="styles/legend/SaranaPemerintahan_2_5.png" /> POS<br />' });
var format_SaranaPendidikan_3 = new ol.format.GeoJSON();
var features_SaranaPendidikan_3 = format_SaranaPendidikan_3.readFeatures(json_SaranaPendidikan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaranaPendidikan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaranaPendidikan_3.addFeatures(features_SaranaPendidikan_3);
var lyr_SaranaPendidikan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaranaPendidikan_3, 
                style: style_SaranaPendidikan_3,
                popuplayertitle: 'Sarana Pendidikan',
                interactive: true,
    title: 'Sarana Pendidikan<br />\
    <img src="styles/legend/SaranaPendidikan_3_0.png" /> PT<br />\
    <img src="styles/legend/SaranaPendidikan_3_1.png" /> SD<br />\
    <img src="styles/legend/SaranaPendidikan_3_2.png" /> SMA<br />\
    <img src="styles/legend/SaranaPendidikan_3_3.png" /> SMP<br />\
    <img src="styles/legend/SaranaPendidikan_3_4.png" /> TK<br />' });
var format_SaranaPerdagangandanNiaga_4 = new ol.format.GeoJSON();
var features_SaranaPerdagangandanNiaga_4 = format_SaranaPerdagangandanNiaga_4.readFeatures(json_SaranaPerdagangandanNiaga_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaranaPerdagangandanNiaga_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaranaPerdagangandanNiaga_4.addFeatures(features_SaranaPerdagangandanNiaga_4);
var lyr_SaranaPerdagangandanNiaga_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaranaPerdagangandanNiaga_4, 
                style: style_SaranaPerdagangandanNiaga_4,
                popuplayertitle: 'Sarana Perdagangan dan Niaga',
                interactive: true,
    title: 'Sarana Perdagangan dan Niaga<br />\
    <img src="styles/legend/SaranaPerdagangandanNiaga_4_0.png" /> BANK<br />\
    <img src="styles/legend/SaranaPerdagangandanNiaga_4_1.png" /> GROSIR<br />\
    <img src="styles/legend/SaranaPerdagangandanNiaga_4_2.png" /> MALL<br />\
    <img src="styles/legend/SaranaPerdagangandanNiaga_4_3.png" /> MINIMARKET<br />\
    <img src="styles/legend/SaranaPerdagangandanNiaga_4_4.png" /> PASAR<br />\
    <img src="styles/legend/SaranaPerdagangandanNiaga_4_5.png" /> SWALAYAN<br />' });
var format_RTHdanOlahraga_5 = new ol.format.GeoJSON();
var features_RTHdanOlahraga_5 = format_RTHdanOlahraga_5.readFeatures(json_RTHdanOlahraga_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RTHdanOlahraga_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RTHdanOlahraga_5.addFeatures(features_RTHdanOlahraga_5);
var lyr_RTHdanOlahraga_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RTHdanOlahraga_5, 
                style: style_RTHdanOlahraga_5,
                popuplayertitle: 'RTH dan Olahraga',
                interactive: true,
    title: 'RTH dan Olahraga<br />\
    <img src="styles/legend/RTHdanOlahraga_5_0.png" /> GOR<br />\
    <img src="styles/legend/RTHdanOlahraga_5_1.png" /> LAPANGAN<br />\
    <img src="styles/legend/RTHdanOlahraga_5_2.png" /> TAMAN<br />' });
var format_SaranaPeribadatan_6 = new ol.format.GeoJSON();
var features_SaranaPeribadatan_6 = format_SaranaPeribadatan_6.readFeatures(json_SaranaPeribadatan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SaranaPeribadatan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SaranaPeribadatan_6.addFeatures(features_SaranaPeribadatan_6);
var lyr_SaranaPeribadatan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SaranaPeribadatan_6, 
                style: style_SaranaPeribadatan_6,
                popuplayertitle: 'Sarana Peribadatan',
                interactive: true,
    title: 'Sarana Peribadatan<br />\
    <img src="styles/legend/SaranaPeribadatan_6_0.png" /> GEREJA<br />\
    <img src="styles/legend/SaranaPeribadatan_6_1.png" /> KELENTENG<br />\
    <img src="styles/legend/SaranaPeribadatan_6_2.png" /> MASJID<br />\
    <img src="styles/legend/SaranaPeribadatan_6_3.png" /> MUSALA<br />\
    <img src="styles/legend/SaranaPeribadatan_6_4.png" /> PURA<br />\
    <img src="styles/legend/SaranaPeribadatan_6_5.png" /> VIHARA<br />' });
var format_BatasAdministrasiKabupatenBandung_7 = new ol.format.GeoJSON();
var features_BatasAdministrasiKabupatenBandung_7 = format_BatasAdministrasiKabupatenBandung_7.readFeatures(json_BatasAdministrasiKabupatenBandung_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasAdministrasiKabupatenBandung_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasAdministrasiKabupatenBandung_7.addFeatures(features_BatasAdministrasiKabupatenBandung_7);
var lyr_BatasAdministrasiKabupatenBandung_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasAdministrasiKabupatenBandung_7, 
                style: style_BatasAdministrasiKabupatenBandung_7,
                popuplayertitle: 'Batas Administrasi Kabupaten Bandung',
                interactive: true,
                title: '<img src="styles/legend/BatasAdministrasiKabupatenBandung_7.png" /> Batas Administrasi Kabupaten Bandung'
            });
var group_CLIP = new ol.layer.Group({
                                layers: [lyr_SaranaKebudayaandanRekreasi_0,lyr_SaranaKesehatan_1,lyr_SaranaPemerintahan_2,lyr_SaranaPendidikan_3,lyr_SaranaPerdagangandanNiaga_4,lyr_RTHdanOlahraga_5,lyr_SaranaPeribadatan_6,],
                                fold: 'open',
                                title: 'CLIP'});

lyr_OSMStandard_0.setVisible(true);lyr_SaranaKebudayaandanRekreasi_0.setVisible(true);lyr_SaranaKesehatan_1.setVisible(true);lyr_SaranaPemerintahan_2.setVisible(true);lyr_SaranaPendidikan_3.setVisible(true);lyr_SaranaPerdagangandanNiaga_4.setVisible(true);lyr_RTHdanOlahraga_5.setVisible(true);lyr_SaranaPeribadatan_6.setVisible(true);lyr_BatasAdministrasiKabupatenBandung_7.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_BatasAdministrasiKabupatenBandung_7,group_CLIP];
lyr_SaranaKebudayaandanRekreasi_0.set('fieldAliases', {'fid': 'fid', 'place_id': 'place_id', 'nama': 'nama', 'lat': 'lat', 'lng': 'lng', 'jenis': 'jenis', 'subjenis': 'subjenis', 'detail': 'detail', 'catatan': 'catatan', 'subjenis_asal': 'subjenis_asal', 'lapis': 'lapis', 'kata_kunci': 'kata_kunci', 'info_kartu': 'info_kartu', 'url': 'url', 'radius': 'radius', });
lyr_SaranaKesehatan_1.set('fieldAliases', {'fid': 'fid', 'place_id': 'place_id', 'nama': 'nama', 'lat': 'lat', 'lng': 'lng', 'subjenis': 'subjenis', 'detail': 'detail', 'tingkat': 'tingkat', 'tingkat_layanan': 'tingkat_layanan', 'subjenis_asal': 'subjenis_asal', 'kata_kunci': 'kata_kunci', 'info_kartu': 'info_kartu', 'url': 'url', 'radius': 'radius', });
lyr_SaranaPemerintahan_2.set('fieldAliases', {'fid': 'fid', 'place_id': 'place_id', 'nama': 'nama', 'lat': 'lat', 'lng': 'lng', 'jenis': 'jenis', 'subjenis': 'subjenis', 'detail': 'detail', 'catatan': 'catatan', 'subjenis_asal': 'subjenis_asal', 'lapis': 'lapis', 'kata_kunci': 'kata_kunci', 'info_kartu': 'info_kartu', 'url': 'url', 'radius': 'radius', });
lyr_SaranaPendidikan_3.set('fieldAliases', {'fid': 'fid', 'npsn': 'npsn', 'nama': 'nama', 'bentuk': 'bentuk', 'subjenis': 'subjenis', 'status': 'status', 'kecamatan': 'kecamatan', 'kelurahan': 'kelurahan', 'lat': 'lat', 'lng': 'lng', 'nama_gmaps': 'nama_gmaps', 'cek': 'cek', 'catatan': 'catatan', 'radius': 'radius', });
lyr_SaranaPerdagangandanNiaga_4.set('fieldAliases', {'fid': 'fid', 'place_id': 'place_id', 'nama': 'nama', 'lat': 'lat', 'lng': 'lng', 'subjenis': 'subjenis', 'orde': 'orde', 'detail': 'detail', 'subjenis_asal': 'subjenis_asal', 'kata_kunci': 'kata_kunci', 'info_kartu': 'info_kartu', 'url': 'url', 'radius': 'radius', });
lyr_RTHdanOlahraga_5.set('fieldAliases', {'fid': 'fid', 'place_id': 'place_id', 'nama': 'nama', 'lat': 'lat', 'lng': 'lng', 'jenis': 'jenis', 'subjenis': 'subjenis', 'detail': 'detail', 'catatan': 'catatan', 'subjenis_asal': 'subjenis_asal', 'lapis': 'lapis', 'kata_kunci': 'kata_kunci', 'info_kartu': 'info_kartu', 'url': 'url', 'radius': 'radius', });
lyr_SaranaPeribadatan_6.set('fieldAliases', {'fid': 'fid', 'place_id': 'place_id', 'nama': 'nama', 'lat': 'lat', 'lng': 'lng', 'subjenis': 'subjenis', 'agama': 'agama', 'detail': 'detail', 'catatan': 'catatan', 'subjenis_asal': 'subjenis_asal', 'kata_kunci': 'kata_kunci', 'info_kartu': 'info_kartu', 'url': 'url', 'radius': 'radius', });
lyr_BatasAdministrasiKabupatenBandung_7.set('fieldAliases', {'fid': 'fid', 'GID_3': 'GID_3', 'GID_0': 'GID_0', 'COUNTRY': 'COUNTRY', 'GID_1': 'GID_1', 'NAME_1': 'Provinsi', 'NL_NAME_1': 'NL_NAME_1', 'GID_2': 'GID_2', 'NAME_2': 'Kabupaten', 'NL_NAME_2': 'NL_NAME_2', 'NAME_3': 'Kecamatan', 'VARNAME_3': 'VARNAME_3', 'NL_NAME_3': 'NL_NAME_3', 'TYPE_3': 'Status', 'ENGTYPE_3': 'ENGTYPE_3', 'CC_3': 'CC_3', 'HASC_3': 'HASC_3', });
lyr_SaranaKebudayaandanRekreasi_0.set('fieldImages', {'fid': 'TextEdit', 'place_id': 'TextEdit', 'nama': 'TextEdit', 'lat': 'TextEdit', 'lng': 'TextEdit', 'jenis': 'TextEdit', 'subjenis': 'TextEdit', 'detail': 'TextEdit', 'catatan': 'TextEdit', 'subjenis_asal': 'TextEdit', 'lapis': 'TextEdit', 'kata_kunci': 'TextEdit', 'info_kartu': 'TextEdit', 'url': 'TextEdit', 'radius': 'Range', });
lyr_SaranaKesehatan_1.set('fieldImages', {'fid': 'TextEdit', 'place_id': 'TextEdit', 'nama': 'TextEdit', 'lat': 'TextEdit', 'lng': 'TextEdit', 'subjenis': 'TextEdit', 'detail': 'TextEdit', 'tingkat': 'TextEdit', 'tingkat_layanan': 'TextEdit', 'subjenis_asal': 'TextEdit', 'kata_kunci': 'TextEdit', 'info_kartu': 'TextEdit', 'url': 'TextEdit', 'radius': 'Range', });
lyr_SaranaPemerintahan_2.set('fieldImages', {'fid': 'TextEdit', 'place_id': 'TextEdit', 'nama': 'TextEdit', 'lat': 'TextEdit', 'lng': 'TextEdit', 'jenis': 'TextEdit', 'subjenis': 'TextEdit', 'detail': 'TextEdit', 'catatan': 'TextEdit', 'subjenis_asal': 'TextEdit', 'lapis': 'TextEdit', 'kata_kunci': 'TextEdit', 'info_kartu': 'TextEdit', 'url': 'TextEdit', 'radius': 'Range', });
lyr_SaranaPendidikan_3.set('fieldImages', {'fid': 'TextEdit', 'npsn': 'Range', 'nama': 'TextEdit', 'bentuk': 'TextEdit', 'subjenis': 'TextEdit', 'status': 'TextEdit', 'kecamatan': 'TextEdit', 'kelurahan': 'TextEdit', 'lat': 'TextEdit', 'lng': 'TextEdit', 'nama_gmaps': 'TextEdit', 'cek': 'TextEdit', 'catatan': 'TextEdit', 'radius': 'Range', });
lyr_SaranaPerdagangandanNiaga_4.set('fieldImages', {'fid': 'TextEdit', 'place_id': 'TextEdit', 'nama': 'TextEdit', 'lat': 'TextEdit', 'lng': 'TextEdit', 'subjenis': 'TextEdit', 'orde': 'TextEdit', 'detail': 'TextEdit', 'subjenis_asal': 'TextEdit', 'kata_kunci': 'TextEdit', 'info_kartu': 'TextEdit', 'url': 'TextEdit', 'radius': 'Range', });
lyr_RTHdanOlahraga_5.set('fieldImages', {'fid': 'TextEdit', 'place_id': 'TextEdit', 'nama': 'TextEdit', 'lat': 'TextEdit', 'lng': 'TextEdit', 'jenis': 'TextEdit', 'subjenis': 'TextEdit', 'detail': 'TextEdit', 'catatan': 'TextEdit', 'subjenis_asal': 'TextEdit', 'lapis': 'TextEdit', 'kata_kunci': 'TextEdit', 'info_kartu': 'TextEdit', 'url': 'TextEdit', 'radius': 'Range', });
lyr_SaranaPeribadatan_6.set('fieldImages', {'fid': 'TextEdit', 'place_id': 'TextEdit', 'nama': 'TextEdit', 'lat': 'TextEdit', 'lng': 'TextEdit', 'subjenis': 'TextEdit', 'agama': 'TextEdit', 'detail': 'TextEdit', 'catatan': 'TextEdit', 'subjenis_asal': 'TextEdit', 'kata_kunci': 'TextEdit', 'info_kartu': 'TextEdit', 'url': 'TextEdit', 'radius': 'Range', });
lyr_BatasAdministrasiKabupatenBandung_7.set('fieldImages', {'fid': 'TextEdit', 'GID_3': 'TextEdit', 'GID_0': 'TextEdit', 'COUNTRY': 'TextEdit', 'GID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'NL_NAME_1': 'TextEdit', 'GID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'NAME_3': 'TextEdit', 'VARNAME_3': 'TextEdit', 'NL_NAME_3': 'TextEdit', 'TYPE_3': 'TextEdit', 'ENGTYPE_3': 'TextEdit', 'CC_3': 'TextEdit', 'HASC_3': 'TextEdit', });
lyr_SaranaKebudayaandanRekreasi_0.set('fieldLabels', {'fid': 'hidden field', 'place_id': 'hidden field', 'nama': 'no label', 'lat': 'hidden field', 'lng': 'hidden field', 'jenis': 'inline label - visible with data', 'subjenis': 'inline label - visible with data', 'detail': 'inline label - visible with data', 'catatan': 'hidden field', 'subjenis_asal': 'hidden field', 'lapis': 'hidden field', 'kata_kunci': 'hidden field', 'info_kartu': 'inline label - visible with data', 'url': 'inline label - visible with data', 'radius': 'hidden field', });
lyr_SaranaKesehatan_1.set('fieldLabels', {'fid': 'hidden field', 'place_id': 'hidden field', 'nama': 'no label', 'lat': 'hidden field', 'lng': 'hidden field', 'subjenis': 'inline label - visible with data', 'detail': 'inline label - visible with data', 'tingkat': 'inline label - visible with data', 'tingkat_layanan': 'inline label - visible with data', 'subjenis_asal': 'hidden field', 'kata_kunci': 'hidden field', 'info_kartu': 'inline label - visible with data', 'url': 'inline label - visible with data', 'radius': 'hidden field', });
lyr_SaranaPemerintahan_2.set('fieldLabels', {'fid': 'hidden field', 'place_id': 'hidden field', 'nama': 'no label', 'lat': 'hidden field', 'lng': 'hidden field', 'jenis': 'inline label - visible with data', 'subjenis': 'inline label - visible with data', 'detail': 'inline label - visible with data', 'catatan': 'hidden field', 'subjenis_asal': 'hidden field', 'lapis': 'hidden field', 'kata_kunci': 'hidden field', 'info_kartu': 'inline label - visible with data', 'url': 'inline label - visible with data', 'radius': 'hidden field', });
lyr_SaranaPendidikan_3.set('fieldLabels', {'fid': 'hidden field', 'npsn': 'inline label - visible with data', 'nama': 'inline label - visible with data', 'bentuk': 'inline label - visible with data', 'subjenis': 'inline label - visible with data', 'status': 'inline label - visible with data', 'kecamatan': 'inline label - visible with data', 'kelurahan': 'inline label - visible with data', 'lat': 'hidden field', 'lng': 'hidden field', 'nama_gmaps': 'hidden field', 'cek': 'hidden field', 'catatan': 'hidden field', 'radius': 'hidden field', });
lyr_SaranaPerdagangandanNiaga_4.set('fieldLabels', {'fid': 'hidden field', 'place_id': 'hidden field', 'nama': 'no label', 'lat': 'hidden field', 'lng': 'hidden field', 'subjenis': 'inline label - visible with data', 'orde': 'inline label - visible with data', 'detail': 'inline label - visible with data', 'subjenis_asal': 'hidden field', 'kata_kunci': 'hidden field', 'info_kartu': 'inline label - visible with data', 'url': 'inline label - visible with data', 'radius': 'hidden field', });
lyr_RTHdanOlahraga_5.set('fieldLabels', {'fid': 'hidden field', 'place_id': 'hidden field', 'nama': 'no label', 'lat': 'hidden field', 'lng': 'hidden field', 'jenis': 'inline label - visible with data', 'subjenis': 'inline label - visible with data', 'detail': 'inline label - visible with data', 'catatan': 'hidden field', 'subjenis_asal': 'hidden field', 'lapis': 'hidden field', 'kata_kunci': 'hidden field', 'info_kartu': 'inline label - visible with data', 'url': 'inline label - visible with data', 'radius': 'hidden field', });
lyr_SaranaPeribadatan_6.set('fieldLabels', {'fid': 'hidden field', 'place_id': 'hidden field', 'nama': 'no label', 'lat': 'hidden field', 'lng': 'hidden field', 'subjenis': 'inline label - visible with data', 'agama': 'inline label - visible with data', 'detail': 'inline label - visible with data', 'catatan': 'hidden field', 'subjenis_asal': 'hidden field', 'kata_kunci': 'hidden field', 'info_kartu': 'inline label - visible with data', 'url': 'inline label - visible with data', 'radius': 'hidden field', });
lyr_BatasAdministrasiKabupatenBandung_7.set('fieldLabels', {'fid': 'hidden field', 'GID_3': 'hidden field', 'GID_0': 'hidden field', 'COUNTRY': 'hidden field', 'GID_1': 'hidden field', 'NAME_1': 'inline label - visible with data', 'NL_NAME_1': 'hidden field', 'GID_2': 'hidden field', 'NAME_2': 'inline label - visible with data', 'NL_NAME_2': 'hidden field', 'NAME_3': 'header label - visible with data', 'VARNAME_3': 'hidden field', 'NL_NAME_3': 'hidden field', 'TYPE_3': 'inline label - visible with data', 'ENGTYPE_3': 'hidden field', 'CC_3': 'hidden field', 'HASC_3': 'hidden field', });
lyr_BatasAdministrasiKabupatenBandung_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});