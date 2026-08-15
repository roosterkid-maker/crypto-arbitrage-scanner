import {
  Router,
} from "express";

import {
  exchangeClockSafetyService,
} from "../time/ExchangeClockSafetyService";

const router =
  Router();

/*
 * VERSION 18 BUILD 9
 *
 * GET /api/execution/clock
 *
 * Read-only clock health diagnostics.
 */
router.get(
  "/",
  (
    _request,
    response,
  ) => {
    response.json({
      success:
        true,

      data:
        exchangeClockSafetyService
          .getReport(),
    });
  },
);

/*
 * POST /api/execution/clock/synchronize
 *
 * Synchronizes supported authoritative
 * exchange clocks.
 *
 * This performs only server-time reads.
 *
 * No order submission.
 * No cancellation.
 */
router.post(
  "/synchronize",
  async (
    _request,
    response,
  ) => {
    try {
      const report =
        await exchangeClockSafetyService
          .synchronizeAllSupported();

      response.json({
        success:
          report
            .allServerSynchronizedClocksHealthy,

        data:
          report,
      });
    } catch (
      error:
        unknown
    ) {
      response
        .status(
          500,
        )
        .json({
          success:
            false,

          message:
            error instanceof Error
              ? error.message
              : "Exchange clock synchronization failed.",
        });
    }
  },
);

export default router;