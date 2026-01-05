<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;

class LocaleController extends Controller
{
    /**
     * Supported locales.
     *
     * @var array<string>
     */
    protected array $supportedLocales = ['en', 'fr', 'ar'];

    /**
     * Update the user's locale preference.
     */
    public function update(Request $request): RedirectResponse
    {
        $locale = $request->input('locale');

        if (in_array($locale, $this->supportedLocales)) {
            Session::put('locale', $locale);
        }

        return redirect()->back();
    }
}
