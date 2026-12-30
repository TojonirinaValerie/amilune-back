import { Router } from "express";
import { seedRoute } from "./seed.routes";
import { shippingAgentRoutes } from "./shipping-agent.routes";
import { contactTypeRoutes } from "./contact-type.routes";
import { shippingAgentContactRoutes } from "./shipping-agent-contact.routes";
import { packageTypeRoutes } from "./package-type.routes";
import { shipmentTypeRoutes } from "./shipment-type.routes";
import { shippingAgentWarehouseRoutes } from "./shipping-agent-warehouse.routes";
import { shippingAgentWarehousePackageTypeRoutes } from "./shipping-agent-warehouse-package-type.routes";
import { currencyRoutes } from "./currency.routes";
import { productCategoryRoutes } from "./product-category.routes";
import { productRoutes } from "./product.routes";
import { productVariantRoutes } from "./product-variant.routes";
import { productVariantAttributeRoutes } from "./product-variant-attribute.routes";
import { productAttributeRoutes } from "./product-attribute.routes";

const router = Router();
const publicRoute = Router();
const protectedRoute = Router();

// ------------------- Public Route -------------------
publicRoute.use("/seed", seedRoute);
publicRoute.use("/currencies", currencyRoutes);
publicRoute.use("/contact-types", contactTypeRoutes);
publicRoute.use("/package-types", packageTypeRoutes);
publicRoute.use("/shipment-types", shipmentTypeRoutes);
publicRoute.use("/shipping-agents/warehouses", shippingAgentWarehouseRoutes);
publicRoute.use(
  "/shipping-agents/warehouses",
  shippingAgentWarehousePackageTypeRoutes,
);
publicRoute.use("/shipping-agents", shippingAgentRoutes);
publicRoute.use("/shipping-agents", shippingAgentContactRoutes);
publicRoute.use("/product-categories", productCategoryRoutes);
publicRoute.use("/product-attribute", productAttributeRoutes);
publicRoute.use("/products", productRoutes);
publicRoute.use("/products-variants", productVariantRoutes);
publicRoute.use("/products-variants-attributes", productVariantAttributeRoutes);

// ----------------------------------------------------

// ----------------- Protected Route -----------------

// ---------------------------------------------------

router.use("/", publicRoute);
// router.use("/", [verifyToken], protectedRoute);

export default router;
