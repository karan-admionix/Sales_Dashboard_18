/** @odoo-module */
import { registry } from "@web/core/registry";
import { SaleDashBoard } from "@adx_sales_dashboard/js/views/sale_dashboard";
import { SaleListRenderer } from '@sale/views/sale_onboarding_list/sale_onboarding_list_renderer';
import { SaleListView } from '@sale/views/sale_onboarding_list/sale_onboarding_list_view';

export class SaleDashBoardRenderer extends SaleListRenderer {
    static template = "adx_sales_dashboard.ListRenderer";
    static components = Object.assign({}, SaleListRenderer.components, { SaleDashBoard });
}

export const SaleDashBoardListView = {
    ...SaleListView,
    Renderer: SaleDashBoardRenderer,
};

registry.category("views").add("sale_dashboard_list", SaleDashBoardListView);
