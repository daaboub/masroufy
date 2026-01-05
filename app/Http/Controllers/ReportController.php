<?php

namespace App\Http\Controllers;

use App\Models\Budget;
use App\Models\Category;
use App\Models\Expense;
use Barryvdh\DomPDF\Facade\Pdf;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Border;
use PhpOffice\PhpSpreadsheet\Style\Fill;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ReportController extends Controller
{
    /**
     * Display the reports page.
     */
    public function index(Request $request): Response
    {
        $month = $request->input('month', Carbon::now()->format('Y-m'));
        $user = $request->user();

        // Get available months (last 12 months)
        $availableMonths = collect();
        for ($i = 0; $i < 12; $i++) {
            $availableMonths->push(Carbon::now()->subMonths($i)->format('Y-m'));
        }

        // Get report data
        $reportData = $this->getReportData($request);

        return Inertia::render('reports/index', [
            'reportData' => $reportData,
            'availableMonths' => $availableMonths,
        ]);
    }

    /**
     * Generate report data for a specific month.
     */
    private function getReportData(Request $request): array
    {
        $month = $request->input('month', Carbon::now()->format('Y-m'));
        $user = $request->user();
        
        // Parse month
        $date = Carbon::createFromFormat('Y-m', $month);
        $monthStart = $date->copy()->startOfMonth();
        $monthEnd = $date->copy()->endOfMonth();

        // Get expenses for the month
        $expenses = Expense::where('user_id', $user->id)
            ->whereBetween('expense_date', [$monthStart, $monthEnd])
            ->with('category')
            ->orderBy('expense_date', 'desc')
            ->get();

        // Calculate totals
        $totalExpenses = $expenses->sum('amount');
        $transactionCount = $expenses->count();

        // Group by category
        $categoryBreakdown = $expenses->groupBy('category_id')->map(function ($items, $categoryId) use ($totalExpenses) {
            $category = $items->first()->category;
            $total = $items->sum('amount');
            return [
                'category_id' => $categoryId,
                'category_name' => $category?->name ?? 'Uncategorized',
                'category_name_ar' => $category?->name_ar,
                'category_name_fr' => $category?->name_fr,
                'category_icon' => $category?->icon,
                'total' => $total,
                'count' => $items->count(),
                'percentage' => $totalExpenses > 0 ? round(($total / $totalExpenses) * 100, 1) : 0,
            ];
        })->sortByDesc('total')->values();

        // Get budgets for the month
        $budgets = Budget::where('user_id', $user->id)
            ->where('month', $month)
            ->with('category')
            ->get()
            ->map(function ($budget) {
                return [
                    'id' => $budget->id,
                    'category_name' => $budget->category?->name ?? 'Global',
                    'category_name_ar' => $budget->category?->name_ar,
                    'category_name_fr' => $budget->category?->name_fr,
                    'category_icon' => $budget->category?->icon,
                    'is_global' => $budget->is_global,
                    'budgeted' => (float) $budget->amount,
                    'spent' => $budget->spent,
                    'difference' => $budget->difference,
                    'percentage' => $budget->percentage,
                    'status' => $budget->status,
                    'result' => $budget->result,
                ];
            });

        // Get previous month for trend
        $prevMonthStart = $date->copy()->subMonth()->startOfMonth();
        $prevMonthEnd = $date->copy()->subMonth()->endOfMonth();
        $prevMonthTotal = Expense::where('user_id', $user->id)
            ->whereBetween('expense_date', [$prevMonthStart, $prevMonthEnd])
            ->sum('amount');

        $monthChange = $prevMonthTotal > 0 
            ? round((($totalExpenses - $prevMonthTotal) / $prevMonthTotal) * 100, 1) 
            : 0;

        return [
            'month' => $month,
            'month_name' => $date->translatedFormat('F Y'),
            'total_expenses' => $totalExpenses,
            'transaction_count' => $transactionCount,
            'category_breakdown' => $categoryBreakdown,
            'budgets' => $budgets,
            'expenses' => $expenses,
            'prev_month_total' => $prevMonthTotal,
            'month_change' => $monthChange,
            'generated_at' => Carbon::now()->format('Y-m-d H:i:s'),
        ];
    }

    /**
     * Export report as PDF.
     */
    public function exportPdf(Request $request)
    {
        $request->validate([
            'month' => 'nullable|date_format:Y-m',
        ]);

        $data = $this->getReportData($request);
        $locale = app()->getLocale();

        $pdf = Pdf::loadView('reports.pdf', [
            'data' => $data,
            'locale' => $locale,
        ]);

        $pdf->setPaper('A4', 'portrait');

        $filename = "masroufy-report-{$data['month']}.pdf";

        return $pdf->download($filename);
    }

    /**
     * Export report as Excel.
     */
    public function exportExcel(Request $request): StreamedResponse
    {
        $request->validate([
            'month' => 'nullable|date_format:Y-m',
        ]);

        $data = $this->getReportData($request);

        $spreadsheet = new Spreadsheet();

        // ==================== Sheet 1: Expenses List ====================
        $sheet1 = $spreadsheet->getActiveSheet();
        $sheet1->setTitle('Expenses');

        // Header styling
        $headerStyle = [
            'font' => ['bold' => true, 'color' => ['rgb' => 'FFFFFF']],
            'fill' => ['fillType' => Fill::FILL_SOLID, 'startColor' => ['rgb' => '4F46E5']],
            'alignment' => ['horizontal' => Alignment::HORIZONTAL_CENTER],
            'borders' => ['allBorders' => ['borderStyle' => Border::BORDER_THIN]],
        ];

        $dataStyle = [
            'borders' => ['allBorders' => ['borderStyle' => Border::BORDER_THIN]],
        ];

        // Headers
        $sheet1->setCellValue('A1', 'Date');
        $sheet1->setCellValue('B1', 'Name');
        $sheet1->setCellValue('C1', 'Category');
        $sheet1->setCellValue('D1', 'Amount (MAD)');
        $sheet1->setCellValue('E1', 'Notes');
        $sheet1->getStyle('A1:E1')->applyFromArray($headerStyle);

        // Data
        $row = 2;
        foreach ($data['expenses'] as $expense) {
            $sheet1->setCellValue("A{$row}", $expense->expense_date);
            $sheet1->setCellValue("B{$row}", $expense->name);
            $sheet1->setCellValue("C{$row}", $expense->category?->name ?? 'Uncategorized');
            $sheet1->setCellValue("D{$row}", $expense->amount);
            $sheet1->setCellValue("E{$row}", $expense->notes ?? '');
            $row++;
        }

        // Total row
        $sheet1->setCellValue("C{$row}", 'TOTAL');
        $sheet1->setCellValue("D{$row}", $data['total_expenses']);
        $sheet1->getStyle("C{$row}:D{$row}")->getFont()->setBold(true);

        // Apply data styles
        $sheet1->getStyle("A2:E{$row}")->applyFromArray($dataStyle);

        // Auto-size columns
        foreach (range('A', 'E') as $col) {
            $sheet1->getColumnDimension($col)->setAutoSize(true);
        }

        // ==================== Sheet 2: Categories Summary ====================
        $sheet2 = $spreadsheet->createSheet();
        $sheet2->setTitle('Categories');

        $sheet2->setCellValue('A1', 'Category');
        $sheet2->setCellValue('B1', 'Transactions');
        $sheet2->setCellValue('C1', 'Total (MAD)');
        $sheet2->setCellValue('D1', 'Percentage');
        $sheet2->getStyle('A1:D1')->applyFromArray($headerStyle);

        $row = 2;
        foreach ($data['category_breakdown'] as $category) {
            $sheet2->setCellValue("A{$row}", $category['category_name']);
            $sheet2->setCellValue("B{$row}", $category['count']);
            $sheet2->setCellValue("C{$row}", $category['total']);
            $sheet2->setCellValue("D{$row}", $category['percentage'] . '%');
            $row++;
        }

        $sheet2->getStyle("A2:D{$row}")->applyFromArray($dataStyle);
        foreach (range('A', 'D') as $col) {
            $sheet2->getColumnDimension($col)->setAutoSize(true);
        }

        // ==================== Sheet 3: Budgets Summary ====================
        $sheet3 = $spreadsheet->createSheet();
        $sheet3->setTitle('Budgets');

        $sheet3->setCellValue('A1', 'Category');
        $sheet3->setCellValue('B1', 'Budgeted (MAD)');
        $sheet3->setCellValue('C1', 'Spent (MAD)');
        $sheet3->setCellValue('D1', 'Difference (MAD)');
        $sheet3->setCellValue('E1', 'Usage %');
        $sheet3->setCellValue('F1', 'Status');
        $sheet3->getStyle('A1:F1')->applyFromArray($headerStyle);

        $row = 2;
        foreach ($data['budgets'] as $budget) {
            $sheet3->setCellValue("A{$row}", $budget['is_global'] ? 'Global Budget' : $budget['category_name']);
            $sheet3->setCellValue("B{$row}", $budget['budgeted']);
            $sheet3->setCellValue("C{$row}", $budget['spent']);
            $sheet3->setCellValue("D{$row}", $budget['difference']);
            $sheet3->setCellValue("E{$row}", $budget['percentage'] . '%');
            
            $statusText = match($budget['status']) {
                'exceeded' => 'EXCEEDED',
                'warning' => 'WARNING',
                default => 'OK',
            };
            $sheet3->setCellValue("F{$row}", $statusText);

            // Color code status
            $statusColor = match($budget['status']) {
                'exceeded' => 'FF0000',
                'warning' => 'FFA500',
                default => '00FF00',
            };
            $sheet3->getStyle("F{$row}")->getFont()->getColor()->setRGB($statusColor);

            $row++;
        }

        $sheet3->getStyle("A2:F{$row}")->applyFromArray($dataStyle);
        foreach (range('A', 'F') as $col) {
            $sheet3->getColumnDimension($col)->setAutoSize(true);
        }

        // ==================== Sheet 4: Summary ====================
        $sheet4 = $spreadsheet->createSheet();
        $sheet4->setTitle('Summary');

        $sheet4->setCellValue('A1', 'Monthly Report Summary');
        $sheet4->getStyle('A1')->getFont()->setBold(true)->setSize(16);
        $sheet4->mergeCells('A1:B1');

        $sheet4->setCellValue('A3', 'Month');
        $sheet4->setCellValue('B3', $data['month_name']);
        $sheet4->setCellValue('A4', 'Total Expenses');
        $sheet4->setCellValue('B4', number_format($data['total_expenses'], 2) . ' MAD');
        $sheet4->setCellValue('A5', 'Number of Transactions');
        $sheet4->setCellValue('B5', $data['transaction_count']);
        $sheet4->setCellValue('A6', 'Previous Month Total');
        $sheet4->setCellValue('B6', number_format($data['prev_month_total'], 2) . ' MAD');
        $sheet4->setCellValue('A7', 'Month-over-Month Change');
        $sheet4->setCellValue('B7', ($data['month_change'] >= 0 ? '+' : '') . $data['month_change'] . '%');
        $sheet4->setCellValue('A8', 'Report Generated');
        $sheet4->setCellValue('B8', $data['generated_at']);

        $sheet4->getStyle('A3:A8')->getFont()->setBold(true);
        foreach (range('A', 'B') as $col) {
            $sheet4->getColumnDimension($col)->setAutoSize(true);
        }

        // Set first sheet as active
        $spreadsheet->setActiveSheetIndex(0);

        // Create response
        $filename = "masroufy-report-{$data['month']}.xlsx";

        $writer = new Xlsx($spreadsheet);

        return new StreamedResponse(function () use ($writer) {
            $writer->save('php://output');
        }, 200, [
            'Content-Type' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
            'Cache-Control' => 'max-age=0',
        ]);
    }
}
