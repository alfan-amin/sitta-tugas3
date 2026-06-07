document.addEventListener("DOMContentLoaded", function(){

    Promise.all([
        ApiService.loadTemplate("templates/status-badge.html"),
        ApiService.loadTemplate("templates/app-modal.html"),
        ApiService.loadTemplate("templates/stock-table.html"),
        ApiService.loadTemplate("templates/do-tracking.html"),
        ApiService.loadTemplate("templates/order-form.html")
    ])
    .then(function(templates){

        let statusBadgeTemplate = templates[0];
        let appModalTemplate = templates[1];
        let stockTableTemplate = templates[2];
        let doTrackingTemplate = templates[3];
        let orderFormTemplate = templates[4];

        registerStatusBadge(statusBadgeTemplate);
        registerAppModal(appModalTemplate);
        registerStockTable(stockTableTemplate);
        registerDoTracking(doTrackingTemplate);
        registerOrderForm(orderFormTemplate);

        Vue.filter("rupiah", function(value){

            if(value === null || value === undefined || value === ""){
                return "Rp 0";
            }

            return "Rp " + Number(value).toLocaleString("id-ID");

        });

        Vue.filter("buah", function(value){

            return Number(value).toLocaleString("id-ID") + " buah";

        });

        Vue.filter("tanggalIndo", function(value){

        if(!value){
            return "-";
        }

        return new Date(value).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        });

        Vue.filter("waktuIndo", function(value){

            if(!value){
                return "-";
            }

            return new Date(value).toLocaleString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            });

        });

        new Vue({
            el: "#app",

            data: {
                tab: "stok",
                loading: true,
                error: "",

                state: {
                    upbjjList: [],
                    kategoriList: [],
                    pengirimanList: [],
                    paket: [],
                    stok: [],
                    tracking: []
                }
            },

            methods: {
                loadData: function(){

                    ApiService.getData()
                        .then(data => {

                            console.log("Data JSON berhasil dimuat:", data);

                            let trackingObject = {};

                            data.tracking.forEach(function(item){

                                let nomorDO = Object.keys(item)[0];

                                trackingObject[nomorDO] = item[nomorDO];

                            });

                            data.tracking = trackingObject;

                            this.state = data;
                            this.loading = false;

                        })
                        .catch(error => {

                            console.error("Error data JSON:", error);

                            this.error = error.message;
                            this.loading = false;

                        });

                },

                addOrder: function(payload){

                    this.$set(this.state.tracking, payload.nomorDO, payload.data);

                    this.tab = "tracking";

                }
            },

            created: function(){

                this.loadData();

            }
        });

    })
    .catch(function(error){

        console.error("Error template:", error);

        document.body.innerHTML = `
            <div style="font-family: Arial; padding: 30px;">
                <h1>Terjadi Error</h1>
                <p>${error.message}</p>
                <p>Cek file template dan path-nya.</p>
            </div>
        `;

    });

});