function registerDoTracking(template){

    Vue.component("ba-do-tracking", {

        template: template,

        props: {
            tracking: {
                type: Object,
                required: true
            }
        },

        data: function(){
            return {
                keyword: "",
                result: null,
                hasSearched: false,
                progressText: ""
            };
        },

        computed: {
            trackingList: function(){

                return Object.keys(this.tracking).map(function(key){

                    return {
                        nomorDO: key,
                        nim: this.tracking[key].nim,
                        nama: this.tracking[key].nama,
                        status: this.tracking[key].status,
                        ekspedisi: this.tracking[key].ekspedisi,
                        tanggalKirim: this.tracking[key].tanggalKirim,
                        paket: this.tracking[key].paket,
                        total: this.tracking[key].total,
                        perjalanan: this.tracking[key].perjalanan
                    };

                }, this);

            }
        },

        methods: {
            searchTracking: function(){

                if(this.keyword === ""){
                    alert("Masukkan Nomor DO atau NIM terlebih dahulu!");
                    return;
                }

                let hasil = this.trackingList.find(function(item){

                    return item.nomorDO.toLowerCase() === this.keyword.toLowerCase()
                        || item.nim === this.keyword;

                }, this);

                this.result = hasil || null;
                this.hasSearched = true;

            },

            resetSearch: function(){

                this.keyword = "";
                this.result = null;
                this.hasSearched = false;
                this.progressText = "";

            },

            addProgress: function(){

                if(!this.result){
                    alert("Cari data tracking terlebih dahulu!");
                    return;
                }

                if(this.progressText === ""){
                    alert("Keterangan progress wajib diisi!");
                    return;
                }

                let progressBaru = {
                    waktu: new Date().toISOString(),
                    keterangan: this.progressText
                };

                // Cukup tambahkan ke data tracking utama saja
                this.tracking[this.result.nomorDO].perjalanan.push(progressBaru);

                // Update status
                this.tracking[this.result.nomorDO].status = "Dalam Perjalanan";
                this.result.status = "Dalam Perjalanan";

                // Kosongkan input
                this.progressText = "";

                alert("Progress perjalanan berhasil ditambahkan");

            }
        },

        watch: {
            keyword: function(value){

                if(value === ""){
                    this.result = null;
                    this.hasSearched = false;
                }

            }
        }

    });

}