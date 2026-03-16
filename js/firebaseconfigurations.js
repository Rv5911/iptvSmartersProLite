// var firebaseConfig = {
// 	    apiKey: "AIzaSyBqIZephdZVBx0265buqykch8dU5rFnJRs",
// 	    authDomain: "iptv-smarterpro-samsung.firebaseapp.com",
// 	    projectId: "iptv-smarterpro-samsung",
// 	    storageBucket: "iptv-smarterpro-samsung.appspot.com",
// 	    messagingSenderId: "690473249153",
// 	    appId: "1:690473249153:web:1979e9b204564120b76080",
// 	    measurementId: "G-745FXSZP0H",
// 	    default_url:"https://smarttv01.iptvsmarters.com/Android",}

var firebaseConfig = {
  apiKey: "AIzaSyDK5uF-816i4_R9UlT0v5_BD12qu3rpF8E",
  authDomain: "smarttvapp-5f8ca.firebaseapp.com",
  projectId: "smarttvapp-5f8ca",
  storageBucket: "smarttvapp-5f8ca.firebasestorage.app",
  messagingSenderId: "430801978001",
  appId: "1:430801978001:web:74d60528a2d1c37dfdb530",
  measurementId: "G-3G73FDKF4B",
};

firebase.initializeApp(firebaseConfig);
firebase.analytics();

var db = firebase.firestore();
window.fetchApiData = function () {
  db.collection("credentials").get()
    .then(function (snapshot) {
      snapshot.forEach(function (doc) {
        console.log(doc.data(),"DOCUMENTS")
        Base_Url=doc.data().api_base_url
        localStorage.setItem("base_Url",Base_Url)
      });

    })
    .catch(function (error) {
      console.log("Error getting fetchApiData entries: " + error.message);
    });
};

window.fetchShowQrCode = function () {
  db.collection("credentials").get()
    .then(function (snapshot) {
      snapshot.forEach(function (doc) {
        show_qr_code=doc.data().show_qr
        localStorage.setItem("show_qr_code",show_qr_code)
      });

    })
    .catch(function (error) {
      console.log("Error getting fetchShowQrCode entries: " + error.message);
    });
};

window.fetchWhmcsLink = function () {
  db.collection("credentials").get()
    .then(function (snapshot) {
      snapshot.forEach(function (doc) {
        Base_Url=doc.data().whmcs_link
        localStorage.setItem("whmcs_link",Base_Url)
      });

    })
    .catch(function (error) {
      console.log("Error getting fetchWhmcsLink: " + error.message);
    });
};