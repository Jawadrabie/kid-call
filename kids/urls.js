import express from 'express';
import { addKid, getKidsOf, callKid } from './kids.js';
import { validateAddingKid, validateGetKidsOf, validateKidIdParam } from './validators.js';

export const router = express.Router();

router.post('/', validateAddingKid, addKid);

router.get('/:id', validateGetKidsOf, getKidsOf);

// Initiate a call for a kid.
router.post('/:id/call', validateKidIdParam, callKid);
