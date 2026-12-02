import * as React from "react";
import { useNavigate } from "react-router-dom";
import { useTypedParams } from "react-router-typesafe-routes";
import { Page } from "components/page";
import { LoadingSkeleton } from "components/loading";
import * as api from "services/api";
import { PassthroughSDK } from "components/passthrough_sdk";
import { InvestorInfo } from "components/investor_info";
import { Fund, Subscription } from "services/api";
import { fundRoute } from "../routes";

export function SubscriptionPage() {
  const { fundId, subscriptionId } = useTypedParams(fundRoute.subscription);
  const [fund, setFund] = React.useState<Fund | null>(null);
  const [subscription, setSubscription] = React.useState<Subscription | null>(null);
  const [token, setToken] = React.useState<string | null>(null);
  const navigate = useNavigate();

  const isLoading = !fund || !subscription;

  const fetchSubscription = async () => {
    const data = await api.getSubscription({ subscriptionId });
    setSubscription(data.subscription);
    setToken(data.token);
  };

  const loadFund = async () => {
    const fundData = await api.getFund({ fundId });
    setFund(fundData);
  };

  React.useEffect(() => {
    loadFund();
    fetchSubscription();
  }, []);

  const handleBackClick = () => {
    navigate(fundRoute.$buildPath({ params: { fundId } }));
  };

  if (isLoading) {
    return (
      <Page size="md" onBack={handleBackClick}>
        <LoadingSkeleton variant="page" />
      </Page>
    );
  }

  return (
    <Page size="md" title={fund?.name} onBack={handleBackClick}>
      {token ? (
        <PassthroughSDK
          key={token}
          token={token}
          onExpire={fetchSubscription}
          onFinish={handleBackClick}
        />
      ) : (
        <InvestorInfo subscription={subscription} />
      )}
    </Page>
  );
}
