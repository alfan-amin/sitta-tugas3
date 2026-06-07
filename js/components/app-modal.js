function registerAppModal(template){

    Vue.component("app-modal", {

        template: template,

        props: {
            show: {
                type: Boolean,
                default: false
            },

            title: {
                type: String,
                default: "Modal"
            }
        }

    });

}