import UserModel from "./users";
import Events from "./events";
import rsvp from "./rsvp";


UserModel.hasMany(Events, {
  foreignKey: "createdBy",
  as: "createdEvents",
});


Events.belongsTo(UserModel, {
  foreignKey: "createdBy",
  as: "creator",
});





UserModel.hasMany(rsvp, {
  foreignKey: "userId",
  as: "rsvps",
});

rsvp.belongsTo(UserModel, {
  foreignKey: "userId",
  as: "user",
});



Events.hasMany(rsvp, {
  foreignKey: "eventId",
  as: "rsvps",
});


rsvp.belongsTo(Events, {
  foreignKey: "eventId",
  as: "event",
});


export {
  UserModel,
  Events,
  rsvp,
};