<!DOCTYPE html>
<html lang="{{ $locale }}" dir="{{ $locale === 'ar' ? 'rtl' : 'ltr' }}">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8"/>
    <title>Masroufy Report - {{ $data['month'] }}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: DejaVu Sans, sans-serif;
            font-size: 12px;
            line-height: 1.5;
            color: #1f2937;
            padding: 20px;
        }
        
        .header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #4f46e5;
        }
        
        .header h1 {
            font-size: 24px;
            color: #4f46e5;
            margin-bottom: 5px;
        }
        
        .header .subtitle {
            font-size: 14px;
            color: #6b7280;
        }
        
        .section {
            margin-bottom: 25px;
        }
        
        .section-title {
            font-size: 16px;
            font-weight: bold;
            color: #4f46e5;
            margin-bottom: 10px;
            padding-bottom: 5px;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .summary-grid {
            display: table;
            width: 100%;
            margin-bottom: 20px;
        }
        
        .summary-item {
            display: table-cell;
            width: 25%;
            text-align: center;
            padding: 15px;
            background: #f9fafb;
            border: 1px solid #e5e7eb;
        }
        
        .summary-item .value {
            font-size: 20px;
            font-weight: bold;
            color: #1f2937;
        }
        
        .summary-item .label {
            font-size: 11px;
            color: #6b7280;
            margin-top: 5px;
        }
        
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 15px;
        }
        
        th, td {
            padding: 8px 10px;
            text-align: left;
            border: 1px solid #e5e7eb;
        }
        
        th {
            background-color: #4f46e5;
            color: white;
            font-weight: bold;
            font-size: 11px;
        }
        
        tr:nth-child(even) {
            background-color: #f9fafb;
        }
        
        .text-right {
            text-align: right;
        }
        
        .text-center {
            text-align: center;
        }
        
        .status-ok {
            color: #059669;
            font-weight: bold;
        }
        
        .status-warning {
            color: #d97706;
            font-weight: bold;
        }
        
        .status-exceeded {
            color: #dc2626;
            font-weight: bold;
        }
        
        .positive {
            color: #dc2626;
        }
        
        .negative {
            color: #059669;
        }
        
        .footer {
            margin-top: 30px;
            padding-top: 15px;
            border-top: 1px solid #e5e7eb;
            text-align: center;
            font-size: 10px;
            color: #9ca3af;
        }
        
        .page-break {
            page-break-after: always;
        }
        
        .trend-badge {
            display: inline-block;
            padding: 3px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-weight: bold;
        }
        
        .trend-up {
            background: #fee2e2;
            color: #dc2626;
        }
        
        .trend-down {
            background: #d1fae5;
            color: #059669;
        }
    </style>
</head>
<body>
    <!-- Header -->
    <div class="header">
        <h1>📊 Masroufy</h1>
        <div class="subtitle">Monthly Financial Report - {{ $data['month_name'] }}</div>
    </div>

    <!-- Summary Section -->
    <div class="section">
        <div class="section-title">📈 Monthly Summary</div>
        <div class="summary-grid">
            <div class="summary-item">
                <div class="value">{{ number_format($data['total_expenses'], 2) }} DH</div>
                <div class="label">Total Expenses</div>
            </div>
            <div class="summary-item">
                <div class="value">{{ $data['transaction_count'] }}</div>
                <div class="label">Transactions</div>
            </div>
            <div class="summary-item">
                <div class="value">{{ number_format($data['prev_month_total'], 2) }} DH</div>
                <div class="label">Previous Month</div>
            </div>
            <div class="summary-item">
                <div class="value">
                    <span class="trend-badge {{ $data['month_change'] > 0 ? 'trend-up' : 'trend-down' }}">
                        {{ $data['month_change'] > 0 ? '+' : '' }}{{ $data['month_change'] }}%
                    </span>
                </div>
                <div class="label">Month Change</div>
            </div>
        </div>
    </div>

    <!-- Category Breakdown -->
    <div class="section">
        <div class="section-title">📁 Expenses by Category</div>
        <table>
            <thead>
                <tr>
                    <th>Category</th>
                    <th class="text-center">Transactions</th>
                    <th class="text-right">Total (MAD)</th>
                    <th class="text-right">% of Total</th>
                </tr>
            </thead>
            <tbody>
                @foreach($data['category_breakdown'] as $category)
                <tr>
                    <td>{{ $category['category_icon'] ?? '📦' }} {{ $category['category_name'] }}</td>
                    <td class="text-center">{{ $category['count'] }}</td>
                    <td class="text-right">{{ number_format($category['total'], 2) }}</td>
                    <td class="text-right">{{ $category['percentage'] }}%</td>
                </tr>
                @endforeach
            </tbody>
            <tfoot>
                <tr style="font-weight: bold; background: #f3f4f6;">
                    <td>TOTAL</td>
                    <td class="text-center">{{ $data['transaction_count'] }}</td>
                    <td class="text-right">{{ number_format($data['total_expenses'], 2) }}</td>
                    <td class="text-right">100%</td>
                </tr>
            </tfoot>
        </table>
    </div>

    <!-- Budgets Overview -->
    @if(count($data['budgets']) > 0)
    <div class="section">
        <div class="section-title">💰 Budgets Overview</div>
        <table>
            <thead>
                <tr>
                    <th>Category</th>
                    <th class="text-right">Budgeted</th>
                    <th class="text-right">Spent</th>
                    <th class="text-right">Difference</th>
                    <th class="text-center">Usage</th>
                    <th class="text-center">Status</th>
                </tr>
            </thead>
            <tbody>
                @foreach($data['budgets'] as $budget)
                <tr>
                    <td>{{ $budget['category_icon'] ?? '🌐' }} {{ $budget['is_global'] ? 'Global Budget' : $budget['category_name'] }}</td>
                    <td class="text-right">{{ number_format($budget['budgeted'], 2) }}</td>
                    <td class="text-right">{{ number_format($budget['spent'], 2) }}</td>
                    <td class="text-right {{ $budget['difference'] >= 0 ? 'negative' : 'positive' }}">
                        {{ $budget['difference'] >= 0 ? '+' : '' }}{{ number_format($budget['difference'], 2) }}
                    </td>
                    <td class="text-center">{{ $budget['percentage'] }}%</td>
                    <td class="text-center">
                        @if($budget['status'] === 'exceeded')
                            <span class="status-exceeded">⛔ EXCEEDED</span>
                        @elseif($budget['status'] === 'warning')
                            <span class="status-warning">⚠️ WARNING</span>
                        @else
                            <span class="status-ok">✅ OK</span>
                        @endif
                    </td>
                </tr>
                @endforeach
            </tbody>
        </table>
    </div>
    @endif

    <!-- Expenses List (Page 2) -->
    <div class="page-break"></div>
    
    <div class="header">
        <h1>📊 Masroufy</h1>
        <div class="subtitle">Detailed Expenses - {{ $data['month_name'] }}</div>
    </div>

    <div class="section">
        <div class="section-title">📝 All Expenses</div>
        <table>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th class="text-right">Amount (MAD)</th>
                </tr>
            </thead>
            <tbody>
                @foreach($data['expenses'] as $expense)
                <tr>
                    <td>{{ \Carbon\Carbon::parse($expense->expense_date)->format('d/m/Y') }}</td>
                    <td>{{ $expense->name }}</td>
                    <td>{{ $expense->category?->icon ?? '📦' }} {{ $expense->category?->name ?? 'Uncategorized' }}</td>
                    <td class="text-right">{{ number_format($expense->amount, 2) }}</td>
                </tr>
                @endforeach
            </tbody>
            <tfoot>
                <tr style="font-weight: bold; background: #f3f4f6;">
                    <td colspan="3">TOTAL</td>
                    <td class="text-right">{{ number_format($data['total_expenses'], 2) }} MAD</td>
                </tr>
            </tfoot>
        </table>
    </div>

    <!-- Footer -->
    <div class="footer">
        <p>Generated by Masroufy on {{ $data['generated_at'] }}</p>
        <p>This report contains confidential financial information.</p>
    </div>
</body>
</html>
