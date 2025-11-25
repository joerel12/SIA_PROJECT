<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{
    /**
     * Handles User Registration.
     */
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => [
                'required', 
                'confirmed', 
                Password::min(8)
                        ->letters()
                        ->symbols()
            ],
        ]);

        /** @var \App\Models\User $user */
        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => bcrypt($validated['password']),
            'role' => 1, // <-- DEFAULT ROLE SET TO 1 (CITIZEN)
        ]);

        $token = $user->createToken('main')->plainTextToken;

        return response([
            'user' => $user, // User object now includes 'role'
            'token' => $token
        ]);
    }

    /**
     * Handles User Login.
     */
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email|string|exists:users,email',
            'password' => 'required'
        ]);

        // Check for password mismatch
        if (!Auth::attempt($credentials)) {
            return response([
                'message' => 'The provided credentials are not correct'
            ], 401);
        }

        /** @var \App\Models\User $user */
        $user = Auth::user();
        
        // --- NOTE: User object already includes 'role' from the database ---
        $token = $user->createToken('main')->plainTextToken;

        return response([
            'user' => $user,
            'token' => $token
        ]);
    }

    /**
     * Handles User Logout.
     */
    public function logout(Request $request)
    {
        /** @var \App\Models\User $user */
        $user = $request->user();
        $user->currentAccessToken()->delete();

        return response('', 204);
    }
}