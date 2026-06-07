function registerStockTable(template){

    Vue.component("ba-stock-table", {

        template: template,

        props: {
            items: {
                type: Array,
                required: true
            },

            upbjjList: {
                type: Array,
                required: true
            },

            kategoriList: {
                type: Array,
                required: true
            }
        },

        data: function(){
            return {
                localItems: [],

                showModal: false,
                editMode: false,
                editIndex: null,

                filter: {
                    upbjj: "",
                    kategori: "",
                    sortBy: "",
                    menipis: false,
                    kosong: false
                },

                form: {
                    kode: "",
                    judul: "",
                    kategori: "",
                    upbjj: "",
                    lokasiRak: "",
                    harga: "",
                    qty: "",
                    safety: "",
                    catatanHTML: ""
                }
            };
        },

        computed: {
            modalTitle: function(){
                if(this.editMode){
                    return "Edit Data Bahan Ajar";
                }

                return "Tambah Data Bahan Ajar";
            },

            kategoriOptions: function(){

                if(!this.filter.upbjj){
                    return this.kategoriList;
                }

                let kategori = this.localItems
                    .filter(function(item){
                        return item.upbjj === this.filter.upbjj;
                    }, this)
                    .map(function(item){
                        return item.kategori;
                    });

                return [...new Set(kategori)];

            },

            filteredItems: function(){

                let data = [...this.localItems];

                if(this.filter.upbjj){
                    data = data.filter(function(item){
                        return item.upbjj === this.filter.upbjj;
                    }, this);
                }

                if(this.filter.kategori){
                    data = data.filter(function(item){
                        return item.kategori === this.filter.kategori;
                    }, this);
                }

                if(this.filter.menipis){
                    data = data.filter(function(item){
                        return item.qty < item.safety && item.qty > 0;
                    });
                }

                if(this.filter.kosong){
                    data = data.filter(function(item){
                        return item.qty === 0;
                    });
                }

                if(this.filter.sortBy === "judul"){
                    data.sort(function(a, b){
                        return a.judul.localeCompare(b.judul);
                    });
                }

                if(this.filter.sortBy === "qty"){
                    data.sort(function(a, b){
                        return a.qty - b.qty;
                    });
                }

                if(this.filter.sortBy === "harga"){
                    data.sort(function(a, b){
                        return a.harga - b.harga;
                    });
                }

                return data;

            }
        },

        methods: {
            openCreateForm: function(){

                this.resetForm();

                this.editMode = false;

                this.editIndex = null;

                this.showModal = true;

            },

            openEditForm: function(item){

                this.editMode = true;

                this.editIndex = this.localItems.findIndex(function(data){
                    return data.kode === item.kode;
                });

                this.form = {
                    kode: item.kode,
                    judul: item.judul,
                    kategori: item.kategori,
                    upbjj: item.upbjj,
                    lokasiRak: item.lokasiRak,
                    harga: item.harga,
                    qty: item.qty,
                    safety: item.safety,
                    catatanHTML: item.catatanHTML
                };

                this.showModal = true;

            },

            closeModal: function(){

                this.showModal = false;

                this.resetForm();

            },

            validateForm: function(){

                if(
                    this.form.kode === "" ||
                    this.form.judul === "" ||
                    this.form.kategori === "" ||
                    this.form.upbjj === "" ||
                    this.form.lokasiRak === "" ||
                    this.form.harga === "" ||
                    this.form.qty === "" ||
                    this.form.safety === ""
                ){
                    alert("Semua field wajib diisi!");
                    return false;
                }

                return true;

            },

            saveItem: function(){

                if(!this.validateForm()){
                    return;
                }

                let dataBaru = {
                    kode: this.form.kode,
                    judul: this.form.judul,
                    kategori: this.form.kategori,
                    upbjj: this.form.upbjj,
                    lokasiRak: this.form.lokasiRak,
                    harga: Number(this.form.harga),
                    qty: Number(this.form.qty),
                    safety: Number(this.form.safety),
                    catatanHTML: this.form.catatanHTML
                };

                if(this.editMode){

                    this.$set(this.localItems, this.editIndex, dataBaru);

                    alert("Data berhasil diperbarui");

                }else{

                    this.localItems.push(dataBaru);

                    alert("Data berhasil ditambahkan");

                }

                this.closeModal();

            },

            deleteItem: function(item){

                let yakin = confirm("Apakah Anda yakin ingin menghapus data " + item.judul + "?");

                if(yakin){

                    let index = this.localItems.findIndex(function(data){
                        return data.kode === item.kode;
                    });

                    if(index !== -1){
                        this.localItems.splice(index, 1);
                    }

                }

            },

            resetForm: function(){

                this.form = {
                    kode: "",
                    judul: "",
                    kategori: "",
                    upbjj: "",
                    lokasiRak: "",
                    harga: "",
                    qty: "",
                    safety: "",
                    catatanHTML: ""
                };

            },

            resetFilter: function(){

                this.filter = {
                    upbjj: "",
                    kategori: "",
                    sortBy: "",
                    menipis: false,
                    kosong: false
                };

            }
        },

        watch: {
            items: {
                immediate: true,
                handler: function(newValue){

                    this.localItems = newValue.slice();

                }
            },

            "filter.upbjj": function(){

                this.filter.kategori = "";

            },

            "filter.menipis": function(value){

                if(value){
                    this.filter.kosong = false;
                }

            },

            "filter.kosong": function(value){

                if(value){
                    this.filter.menipis = false;
                }

            }
        }

    });

}