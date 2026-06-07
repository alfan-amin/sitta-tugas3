function registerOrderForm(template){

    Vue.component("ba-order-form", {

        template: template,

        props: {
            pengirimanList: {
                type: Array,
                required: true
            },

            paket: {
                type: Array,
                required: true
            },

            tracking: {
                type: Object,
                required: true
            }
        },

        data: function(){
            return {
                form: {
                    nomorDO: "",
                    nim: "",
                    nama: "",
                    ekspedisi: "",
                    paket: "",
                    tanggalKirim: new Date().toISOString().substr(0,10),
                    total: 0
                }
            };
        },

        computed: {
            selectedPaket: function(){

                return this.paket.find(function(item){
                    return item.kode === this.form.paket;
                }, this);

            }
        },

        methods: {
            generateNomorDO: function(){

                let tahun = new Date().getFullYear();

                let prefix = "DO" + tahun + "-";

                let nomorDO = Object.keys(this.tracking)
                    .filter(function(key){
                        return key.startsWith(prefix);
                    })
                    .map(function(key){
                        return Number(key.replace(prefix, ""));
                    })
                    .filter(function(number){
                        return !isNaN(number);
                    });

                let nomorBerikutnya = 1;

                if(nomorDO.length > 0){
                    nomorBerikutnya = Math.max(...nomorDO) + 1;
                }

                return prefix + String(nomorBerikutnya).padStart(3, "0");

            },

            validateForm: function(){

                if(
                    this.form.nim === "" ||
                    this.form.nama === "" ||
                    this.form.ekspedisi === "" ||
                    this.form.paket === "" ||
                    this.form.tanggalKirim === ""
                ){
                    alert("Semua field Delivery Order wajib diisi!");
                    return false;
                }

                return true;

            },

            submitOrder: function(){

                if(!this.validateForm()){
                    return;
                }

                let payload = {
                    nomorDO: this.form.nomorDO,

                    data: {
                        nim: this.form.nim,
                        nama: this.form.nama,
                        status: "Diproses",
                        ekspedisi: this.form.ekspedisi,
                        tanggalKirim: this.form.tanggalKirim,
                        paket: this.form.paket,
                        total: this.form.total,
                        perjalanan: [
                            {
                                waktu: new Date().toISOString(),
                                keterangan: "Delivery Order berhasil dibuat"
                            }
                        ]
                    }
                };

                this.$emit("add-order", payload);

                alert("Delivery Order berhasil dibuat dengan nomor " + this.form.nomorDO);

                this.resetForm();

            },

            resetForm: function(){

                this.form = {
                    nomorDO: this.generateNomorDO(),
                    nim: "",
                    nama: "",
                    ekspedisi: "",
                    paket: "",
                    tanggalKirim: new Date().toISOString().substr(0,10),
                    total: 0
                };

            }
        },

        watch: {
            selectedPaket: function(newValue){

                if(newValue){
                    this.form.total = newValue.harga;
                }else{
                    this.form.total = 0;
                }

            }
        },

        mounted: function(){

            this.form.nomorDO = this.generateNomorDO();

        }

    });

}