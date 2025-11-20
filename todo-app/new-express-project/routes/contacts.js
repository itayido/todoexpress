var express = require("express");
var router = express.Router();
const Joi = require("joi");

const contacts = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    phone: "+1-555-201-4821",
  },
  {
    id: 2,
    name: "Michael Carter",
    email: "michael.carter@example.com",
    phone: "+1-555-933-1044",
  },
  {
    id: 3,
    name: "Sophie Anderson",
    email: "sophie.anderson@example.com",
    phone: "+1-555-728-9923",
  },
  {
    id: 4,
    name: "Daniel Kim",
    email: "daniel.kim@example.com",
    phone: "+1-555-884-3319",
  },
  {
    id: 5,
    name: "Emma Martinez",
    email: "emma.martinez@example.com",
    phone: "+1-555-443-7721",
  },
  {
    id: 6,
    name: "James Walker",
    email: "james.walker@example.com",
    phone: "+1-555-155-6048",
  },
  {
    id: 7,
    name: "Olivia Bennett",
    email: "olivia.bennett@example.com",
    phone: "+1-555-312-5082",
  },
  {
    id: 8,
    name: "Lucas Rivera",
    email: "lucas.rivera@example.com",
    phone: "+1-555-721-1109",
  },
  {
    id: 9,
    name: "Ava Thompson",
    email: "ava.thompson@example.com",
    phone: "+1-555-679-4417",
  },
  {
    id: 10,
    name: "William Brooks",
    email: "william.brooks@example.com",
    phone: "+1-555-940-8273",
  },
];

const contactSchema = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().required(),
  phone: Joi.string().min(5).required(),
  address: Joi.string().min(5).required(),
});

/* GET users listing. */
router.get("/", function (req, res) {
  console.log();
  console.log(res);
  res.send(contacts);
});

//get specific user
router.get("/:id", (req, res) => {
  const contact = contacts.find((c) => c.id === parseInt(req.params.id));
  if (!contact) return res.status(404).send("Contact not found");
  res.send(contact);
});

//post new user
router.post("/", (req, res) => {
  const { error } = contactSchema.validate(req.body);

  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  const newContact = {
    id: contacts.length + 1,
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
  };

  contacts.push(newContact);
  res.send(newContact);
});

//delete new user
router.delete("/:id", (req, res) => {
  const contact = contacts.find((c) => c.id === parseInt(req.params.id));
  if (!contact) return res.status(404).send("Contact not found");

  const index = contacts.indexOf(contact);
  contacts.splice(index, 1);
  res.send(contact);
});

//put
router.put("/:id", (req, res) => {
  const contact = contacts.find((c) => c.id === parseInt(req.params.id));
  if (!contact) return res.status(404).send("Contact not found");
  const { error } = contactSchema.validate(req.body);
  const id = req.params.id;

  if (error) {
    return res.status(400).send(error.details[0].message);
  }

  const newContact = {
    id: id,
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
  };

  contacts[id - 1] = newContact;
  res.send(newContact);
});

module.exports = router;
