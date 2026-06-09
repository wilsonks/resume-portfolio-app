import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../services/api";

export const fetchPortfolio = createAsyncThunk(
  "portfolio/fetchPortfolio",
  async () => {
    const response = await api.get("/portfolio");
    return response.data;
  },
);

const portfolioSlice = createSlice({
  name: "portfolio",
  initialState: {
    profile: null,
    skills: [],
    projects: [],
    experiences: [],
    education: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPortfolio.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPortfolio.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload.profile;
        state.skills = action.payload.skills;
        state.projects = action.payload.projects;
        state.experiences = action.payload.experiences;
        state.education = action.payload.education;
      })
      .addCase(fetchPortfolio.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default portfolioSlice.reducer;
