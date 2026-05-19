import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";
import {
  getUsersController,
  updateUserRoleController,
  deleteOfferController,
  moderateOfferController,
} from "./admin.controller";
import { updateProfile } from "../auth/auth.service";

const router = Router();

router.use(authMiddleware);
router.use(roleMiddleware("admin"));

router.get("/users", getUsersController);
router.patch("/users/:id", updateUserRoleController);
router.delete("/offers/:id", deleteOfferController);
router.patch("/offers/:id", moderateOfferController);

export const meRouter = Router();

meRouter.use(authMiddleware);
meRouter.get("/", (req: Request, res: Response) => {
  res.status(200).json((req as any).user);
});

meRouter.patch("/", async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id as string | undefined;
    if (!userId) return res.status(401).json({ message: "Non authentifiÃ©" });
    const { firstName, lastName, phone } = req.body ?? {};
    const result = await updateProfile(userId, { firstName, lastName, phone });
    res.status(200).json(result);
  } catch (err) {
    res
      .status(400)
      .json({ message: err instanceof Error ? err.message : "Erreur" });
  }
});

export default router;