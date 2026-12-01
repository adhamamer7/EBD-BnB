
import {
    getAllListings,
    getListingById,
    addListing,
    updateListing,
    removeListing,
} from "../models/Listings.js"; 

export async function handleGetAll(req, res) {
    res.json(await getAllListings());
}

export async function handleGetOne(req, res) {
    res.json(await getListingById(req.params.id));
}

export async function handleCreate(req, res) {
    res.status(201).json(await addListing(req.body));
}

export async function handleUpdate(req, res) {
    res.json(await updateListing(req.params.id, req.body));
}

export async function handleDelete(req, res) {
    res.json(await removeListing(req.params.id));
}
