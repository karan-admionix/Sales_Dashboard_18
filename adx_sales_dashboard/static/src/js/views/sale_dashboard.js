/** @odoo-module */
import { useService } from "@web/core/utils/hooks";
import { Component, onWillStart, onWillUpdateProps } from "@odoo/owl";

export class SaleDashBoard extends Component {
    static template = "adx_sales_dashboard.SaleDashboard";
    static props = { list: { type: Object, optional: true } };
    setup() {
        this.orm = useService("orm");
        this.action = useService("action");

        onWillStart(async () => {
            await this.updateDashboardState();
        });
        onWillUpdateProps(async () => {
            await this.updateDashboardState();
        });
    }
    async updateDashboardState() {
        this.saleData = await this.orm.call("sale.order", "retrieve_dashboard");
        this.multiuser = JSON.stringify(this.saleData.global) !== JSON.stringify(this.saleData.my);
    }

    /**
     * This method clears the current search query and activates
     * the filters found in `filter_name` attribute from button pressed.
     *
     * BUG FIX: Replaced direct mutation of searchModel.query (which bypasses
     * Odoo 18 reactivity) with proper toggleSearchItem calls to deactivate
     * all active items first, then activate the requested filter.
     */
    setSearchContext(ev) {
        const filter_name = ev.currentTarget.getAttribute("filter_name");
        const filters = filter_name.split(",");

        // Deactivate all currently active search items
        const activeItems = this.env.searchModel.getSearchItems((item) => item.isActive);
        for (const item of activeItems) {
            this.env.searchModel.toggleSearchItem(item.id);
        }

        // Activate the requested filter items
        const searchItems = this.env.searchModel.getSearchItems((item) =>
            filters.includes(item.name)
        );
        for (const item of searchItems) {
            this.env.searchModel.toggleSearchItem(item.id);
        }
    }
}
