"use client"

import type React from "react"

import { createContext, useContext, useReducer, useEffect } from "react"

interface FavoriteItem {
  id: number
  name: string
  price: number
  image: string
  category: string
  description: string
}

interface FavoritesState {
  items: FavoriteItem[]
  count: number
}

type FavoritesAction =
  | { type: "ADD_FAVORITE"; payload: FavoriteItem }
  | { type: "REMOVE_FAVORITE"; payload: { id: number } }
  | { type: "CLEAR_FAVORITES" }
  | { type: "LOAD_FAVORITES"; payload: FavoritesState }

const initialState: FavoritesState = {
  items: [],
  count: 0,
}

function favoritesReducer(state: FavoritesState, action: FavoritesAction): FavoritesState {
  switch (action.type) {
    case "ADD_FAVORITE": {
      const existingItem = state.items.find((item) => item.id === action.payload.id)
      if (existingItem) {
        return state // Item already in favorites
      }

      const newItems = [...state.items, action.payload]
      return {
        items: newItems,
        count: newItems.length,
      }
    }

    case "REMOVE_FAVORITE": {
      const newItems = state.items.filter((item) => item.id !== action.payload.id)
      return {
        items: newItems,
        count: newItems.length,
      }
    }

    case "CLEAR_FAVORITES":
      return initialState

    case "LOAD_FAVORITES":
      return action.payload

    default:
      return state
  }
}

const FavoritesContext = createContext<{
  state: FavoritesState
  addFavorite: (item: FavoriteItem) => void
  removeFavorite: (id: number) => void
  clearFavorites: () => void
  isFavorite: (id: number) => boolean
} | null>(null)

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(favoritesReducer, initialState)

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem("luxe-jewelry-favorites")
    if (savedFavorites) {
      try {
        const parsedFavorites = JSON.parse(savedFavorites)
        dispatch({ type: "LOAD_FAVORITES", payload: parsedFavorites })
      } catch (error) {
        console.error("Failed to load favorites from localStorage:", error)
      }
    }
  }, [])

  // Save favorites to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("luxe-jewelry-favorites", JSON.stringify(state))
  }, [state])

  const addFavorite = (item: FavoriteItem) => {
    dispatch({ type: "ADD_FAVORITE", payload: item })
  }

  const removeFavorite = (id: number) => {
    dispatch({ type: "REMOVE_FAVORITE", payload: { id } })
  }

  const clearFavorites = () => {
    dispatch({ type: "CLEAR_FAVORITES" })
  }

  const isFavorite = (id: number) => {
    return state.items.some((item) => item.id === id)
  }

  return (
    <FavoritesContext.Provider value={{ state, addFavorite, removeFavorite, clearFavorites, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider")
  }
  return context
}
