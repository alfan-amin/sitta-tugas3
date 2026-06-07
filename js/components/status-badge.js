function registerStatusBadge(template){

    Vue.component("status-badge", {

        template: template,

        props: {
            item: {
                type: Object,
                required: true
            }
        },

        data: function(){
            return {
                showTooltip: false
            };
        },

        computed: {
            statusText: function(){

                if(this.item.qty === 0){
                    return "❌ Kosong";
                }else if(this.item.qty < this.item.safety){
                    return "⚠️ Menipis";
                }else{
                    return "✅ Aman";
                }

            },

            statusClass: function(){

                if(this.item.qty === 0){
                    return "status-danger";
                }else if(this.item.qty < this.item.safety){
                    return "status-warning";
                }else{
                    return "status-safe";
                }

            }
        }

    });

}