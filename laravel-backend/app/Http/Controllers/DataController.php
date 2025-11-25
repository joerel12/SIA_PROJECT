<?php

namespace App\Http\Controllers;

// Necessary Imports for Models and Database access
use App\Models\EvacuationCenter;
use App\Models\Alert;
use App\Models\Report;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DataController extends Controller
{
    /**
     * Fetches all Evacuation Centers.
     */
    public function getCenters()
    {
        return EvacuationCenter::all();
    }

    /**
     * Fetches all active Alerts.
     */
    public function getAlerts()
    {
        return Alert::where('status', 'active')->get();
    }

    /**
     * Finds the nearest evacuation center based on user coordinates (lat/lng).
     */
    public function getNearest(Request $request)
    {
        $request->validate([
            'lat' => 'required|numeric',
            'lng' => 'required|numeric',
        ]);

        $latitude = $request->lat;
        $longitude = $request->lng;

        // Haversine formula to calculate the distance
        $nearest = EvacuationCenter::select('*')
            ->selectRaw('( 6371 * acos( cos( radians(?) ) * cos( radians( latitude ) ) * cos( radians( longitude ) - radians(?) ) + sin( radians(?) ) * sin( radians( latitude ) ) ) ) AS distance', 
                [$latitude, $longitude, $latitude]
            )
            ->orderBy('distance')
            ->limit(1)
            ->get();

        return $nearest;
    }

    /**
     * Stores a new Report from a logged-in user.
     */
    public function storeReport(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|string',
            'description' => 'required|string',
            'location_text' => 'required|string',
        ]);

        return Report::create([
            'user_id' => $request->user()->id,
            'type' => $validated['type'],
            'description' => $validated['description'],
            'location_text' => $validated['location_text'],
            'status' => 'pending'
        ]);
    }
}