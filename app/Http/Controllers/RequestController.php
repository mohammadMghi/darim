<?php

namespace App\Http\Controllers;

use App\Models\HouseRequest;
use Inertia\Inertia;

class RequestController extends Controller
{
    public function index()
    {
        return Inertia::render('requester/requests/index', [
            'requests' => HouseRequest::latest()->get()->map(fn ($r) => [
                'id' => $r->id,
                'title' => $r->title,
                'description' => $r->description,
                'date' => $r->created_at->locale('fa')->isoFormat('YYYY/M/D'),  
                'image' => asset($r->image),
                'tags' => [
                    ['label' => 'فوری', 'tone' => 'danger'],
                ],
            ]),
        ]);
    }
}
