<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index()
    {
        return response()->json(User::with(['role', 'branch'])->get());
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'branch_id' => 'nullable|exists:branches,id',
            'role_id'   => 'required|exists:roles,id',
            'name'      => 'required|string|max:255',
            'email'     => 'required|email|unique:users,email',
            'password'  => 'required|string|min:8',
            'is_active' => 'boolean',
        ]);

        $data['password'] = Hash::make($data['password']);
        $user = User::create($data);

        return response()->json($user->load(['role', 'branch']), 201);
    }

    public function show(User $user)
    {
        return response()->json($user->load(['role', 'branch']));
    }

    public function update(Request $request, User $user)
    {
        $data = $request->validate([
            'branch_id' => 'nullable|exists:branches,id',
            'role_id'   => 'nullable|exists:roles,id',
            'name'      => 'sometimes|string|max:255',
            'email'     => "sometimes|email|unique:users,email,{$user->id}",
            'password'  => 'nullable|string|min:8',
            'is_active' => 'boolean',
        ]);

        if (!empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        $user->update($data);
        return response()->json($user->load(['role', 'branch']));
    }

    public function roles()
    {
        return response()->json(Role::all());
    }
}
