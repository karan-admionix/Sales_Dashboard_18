# -*- coding: utf-8 -*-

{
    'name': 'Sales KPIs Dashboard',
    'summary': '''
        Sales KPIs Dashboard
    ''',
    'description': '''
        This module provides a KPIs feature in sales order so user can see data in KPI dashboard.
        
        KPIs included:
        - Quotes (Draft quotations)
        - Orders (Confirmed sales orders)
        - To Invoice (Orders pending invoicing)
        - Pending Deliveries (Orders with pending deliveries)
        - Partially Paid (Orders with partial payments)
        - Overdue Payments (Orders with overdue invoices)
        - Partially Delivered (Orders partially delivered)
        - Late Delivery (Orders past scheduled delivery date)
        - Waiting (Orders waiting for stock)
        - Cancelled Orders
        - Returned Orders (Orders with returns)
        - Backordered Items (Orders with backorders)
    ''',
    'author': 'ADmmionix Solutions',
    'website': 'https://admionixsolutions.com/',
    'category': 'Sales',
    'version': '18.0.1.0.6',
    'license': 'OPL-1',
    'depends': [
        'sale_management',
        'sale_stock',
    ],
    'data': [
        'views/sale_order_views.xml'
    ],
    'assets': {
        'web.assets_backend': [
            'adx_sales_dashboard/static/src/js/views/sale_dashboard.js',
            'adx_sales_dashboard/static/src/js/views/sale_listview.js',
            'adx_sales_dashboard/static/src/js/views/sale_dashboard.xml',
            'adx_sales_dashboard/static/src/js/views/sale_listview.xml',
            'adx_sales_dashboard/static/src/js/views/sale_dashboard.scss',
        ],
    },
    'application': True,
    'installable': True,
}
