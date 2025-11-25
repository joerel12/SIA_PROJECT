<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DataController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// Public Read Routes
Route::get('/evacuation-centers', [DataController::class, 'getCenters']);
Route::get('/alerts', [DataController::class, 'getAlerts']);
Route::get('/nearest-center', [DataController::class, 'getNearest']);

// Protected Routes (Must be logged in)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    
    // Protected logout route
    Route::post('/logout', [AuthController::class, 'logout']);

    // Reports endpoint (protected)
    Route::post('/reports', [DataController::class, 'storeReport']);

    // --- Evacuation Center Management (Protected CRUD) ---
    // POST: Create a new center
    Route::post('/evacuation-centers', [DataController::class, 'storeCenter']);
    
    // PATCH: Update an existing center (This route resolves your 404 error)
    Route::patch('/evacuation-centers/{id}', [DataController::class, 'updateCenter']);

    // DELETE: Remove a center
    Route::delete('/evacuation-centers/{id}', [DataController::class, 'destroyCenter']);
});