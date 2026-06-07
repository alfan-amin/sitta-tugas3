var ApiService = {
    getData: function(){

        return fetch("data/dataBahanAjar.json")
            .then(function(response){

                if(!response.ok){
                    throw new Error("Gagal memuat data JSON");
                }

                return response.json();

            });

    },

    loadTemplate: function(path){

        return fetch(path)
            .then(function(response){

                if(!response.ok){
                    throw new Error("Template tidak ditemukan: " + path);
                }

                return response.text();

            });

    }
};