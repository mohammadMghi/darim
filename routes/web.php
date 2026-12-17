<?php

use App\Http\Controllers\ProposalsController;
use App\Http\Controllers\RequestController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');


Route::get('/requests', [RequestController::class, 'index'])->name('requests.index');
Route::get('/proposals', [ProposalsController::class, 'index'])->name('proposals.index');