// src/redux/slices/userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getUsers = createAsyncThunk("user/getUsers", async (_, thunkAPI) => {
  const state = thunkAPI.getState();
  try {
    const res = await axios.get("http://localhost:5000/api/user/all-users", {
      headers: { Authorization: `Bearer ${state.auth.token}` },
    });
    return res.data.usersDetails || []; // normalize to usersDetails
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const deleteUser = createAsyncThunk("user/deleteUser", async (id, thunkAPI) => {
  const state = thunkAPI.getState();
  try {
    const res = await axios.delete(`http://localhost:5000/api/user/delete-user/${id}`, {
      headers: { Authorization: `Bearer ${state.auth.token}` },
    });
    return { id, message: res.data.message };
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const addUser = createAsyncThunk("user/addUser", async (data, thunkAPI) => {
  const state = thunkAPI.getState();
  try {
    const res = await axios.post("http://localhost:5000/api/user/register-user", data, {
      headers: { Authorization: `Bearer ${state.auth.token}` },
    });
    return res.data.userDetails; // match backend
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
  }
});

const userSlice = createSlice({
  name: "user",
  initialState: { users: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUsers.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(getUsers.fulfilled, (state, action) => { state.loading = false; state.users = action.payload; })
      .addCase(getUsers.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(deleteUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter(u => u._id !== action.payload.id);
      })
      .addCase(deleteUser.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(addUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(addUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload);
      })
      .addCase(addUser.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
  },
});

export default userSlice.reducer;




