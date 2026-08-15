import "dotenv/config";

import {
  liveExecutionService,
} from "../LiveExecutionService";

async function main(): Promise<void> {
  const exchanges = [
    "coindcx",
    "binance",
    "bybit",
    "coinswitch",
  ];

  console.log(
    "\n====================================",
  );

  console.log(
    "LIVE EXECUTION ADAPTER REGISTRATION",
  );

  console.log(
    "====================================",
  );

  const rows =
    exchanges.map(
      (exchange) => {
        const registered =
          liveExecutionService.hasAdapter(
            exchange,
          );

        const adapter =
          registered
            ? liveExecutionService.getAdapter(
                exchange,
              )
            : null;

        const status =
          liveExecutionService
            .getExchangeStatus(
              exchange,
            );

        return {
          Exchange:
            exchange,

          Registered:
            registered,

          AdapterName:
            adapter?.exchange ??
            "missing",

          SupportsPostOnly:
            status.capabilities
              ?.supportsPostOnly ??
            false,

          CredentialsConfigured:
            status
              .credentialsConfigured,

          VerificationState:
            status
              .verificationState,

          AuthenticationVerified:
            status
              .authenticationVerified,

          VerificationFresh:
            status
              .readOnlyVerificationFresh,

          ApiReachable:
            status
              .exchangeApiReachable,

          LiveExecutionEnabled:
            status
              .liveExecutionEnabled,

          StrictConnected:
            status
              .adapterConnected,
        };
      },
    );

  console.table(
    rows,
  );

  const allRegistered =
    rows.every(
      (row) =>
        row.Registered &&
        row.AdapterName ===
          row.Exchange,
    );

  const verificationIsFailClosed =
    rows.every(
      (row) =>
        row.VerificationState ===
        "VERIFIED"
          ? row.AuthenticationVerified &&
            row.ApiReachable &&
            row.VerificationFresh &&
            !row.LiveExecutionEnabled &&
            !row.StrictConnected
          : !row.StrictConnected,
    );

  const postOnlyCapabilityTruth =
    rows.every(
      (row) =>
        row.SupportsPostOnly ===
        (
          row.Exchange ===
            "binance" ||
          row.Exchange ===
            "bybit"
        ),
    );

  const readOnlyOnlyExchanges =
    [
      "unocoin",
    ];

  const unauditedAdaptersStaySeparated =
    readOnlyOnlyExchanges.every(
      (exchange) => {
        const status =
          liveExecutionService
            .getMonitoredExchangeStatus(
              exchange,
            );

        return (
          liveExecutionService
            .getMonitoredExchanges()
            .includes(
              exchange,
            ) &&
          !liveExecutionService
            .hasAdapter(
              exchange,
            ) &&
          !status.adapterRegistered &&
          !status.liveExecutionEnabled &&
          !status.adapterConnected
        );
      },
    );

  if (
    !allRegistered ||
    !verificationIsFailClosed ||
    !unauditedAdaptersStaySeparated ||
    !postOnlyCapabilityTruth
  ) {
    console.error(
      "\nADAPTER REGISTRATION TEST FAILED.",
    );

    if (
      !verificationIsFailClosed
    ) {
      console.error(
        "An unverified adapter was reported as strictly connected.",
      );
    }

    if (
      !unauditedAdaptersStaySeparated
    ) {
      console.error(
        "UnoCoin authenticated-read monitoring was incorrectly registered as LIVE order capability.",
      );
    }

    process.exitCode = 1;

    return;
  }

  console.log(
    "\nADAPTER REGISTRATION TEST PASSED.",
  );

  console.log(
    "No order was placed.",
  );
}

void main().catch(
  (error: unknown) => {
    console.error(
      "\n[Adapter Registration Test]",
      error instanceof Error
        ? error.message
        : error,
    );

    process.exitCode = 1;
  },
);
