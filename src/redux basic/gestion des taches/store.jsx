import { legacy_createStore } from "redux";

/* ========= ACTION TYPES ========= */
const AJOUTER_TACHE = "AJOUTER_TACHE";
const SUPPRIMER_TACHE = "SUPPRIMER_TACHE";

/* ========= ACTIONS ========= */
export const ajouter = (nom) => ({
  type: AJOUTER_TACHE,
  payload: {
    id: Date.now(),
    nom
  }
});

export const supprimer = (id) => ({
  type: SUPPRIMER_TACHE,
  payload: id
});

/* ========= REDUCER ========= */
const initialState = {
  listTaches: []
};

function tachesReducer(state = initialState, action) {
  switch (action.type) {
    case AJOUTER_TACHE:
      return {
        ...state,
        listTaches: [...state.listTaches, action.payload]
      };

    case SUPPRIMER_TACHE:
      return {
        ...state,
        listTaches: state.listTaches.filter(
          (t) => t.id !== action.payload
        )
      };

    default:
      return state;
  }
}

export const store = legacy_createStore(tachesReducer);
