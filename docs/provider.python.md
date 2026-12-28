# `provider` Submodule <a name="`provider` Submodule" id="@cdktn/provider-aws.provider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AwsProvider <a name="AwsProvider" id="@cdktn/provider-aws.provider.AwsProvider"></a>

- *Implements:* constructs.IConstruct, constructs.IDependable

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs | aws}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.provider.AwsProvider.Initializer"></a>

```python
from cdktn_provider_aws import provider

provider.AwsProvider(
  scope: Construct,
  id: str,
  access_key: str = None,
  alias: str = None,
  allowed_account_ids: typing.List[str] = None,
  assume_role: IResolvable | typing.List[AwsProviderAssumeRole] = None,
  assume_role_with_web_identity: IResolvable | typing.List[AwsProviderAssumeRoleWithWebIdentity] = None,
  custom_ca_bundle: str = None,
  default_tags: IResolvable | typing.List[AwsProviderDefaultTags] = None,
  ec2_metadata_service_endpoint: str = None,
  ec2_metadata_service_endpoint_mode: str = None,
  endpoints: IResolvable | typing.List[AwsProviderEndpoints] = None,
  forbidden_account_ids: typing.List[str] = None,
  http_proxy: str = None,
  https_proxy: str = None,
  ignore_tags: IResolvable | typing.List[AwsProviderIgnoreTags] = None,
  insecure: bool | IResolvable = None,
  max_retries: typing.Union[int, float] = None,
  no_proxy: str = None,
  profile: str = None,
  region: str = None,
  retry_mode: str = None,
  s3_us_east1_regional_endpoint: str = None,
  s3_use_path_style: bool | IResolvable = None,
  secret_key: str = None,
  shared_config_files: typing.List[str] = None,
  shared_credentials_files: typing.List[str] = None,
  skip_credentials_validation: bool | IResolvable = None,
  skip_metadata_api_check: str = None,
  skip_region_validation: bool | IResolvable = None,
  skip_requesting_account_id: bool | IResolvable = None,
  sts_region: str = None,
  tag_policy_compliance: str = None,
  token: str = None,
  token_bucket_rate_limiter_capacity: typing.Union[int, float] = None,
  use_dualstack_endpoint: bool | IResolvable = None,
  use_fips_endpoint: bool | IResolvable = None,
  user_agent: typing.List[str] = None
)
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.scope">scope</a></code> | <code>constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.id">id</a></code> | <code>str</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.accessKey">access_key</a></code> | <code>str</code> | The access key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.alias">alias</a></code> | <code>str</code> | Alias name. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.allowedAccountIds">allowed_account_ids</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#allowed_account_ids \| AwsProvider#allowed_account_ids}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.assumeRole">assume_role</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>]</code> | assume_role block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.assumeRoleWithWebIdentity">assume_role_with_web_identity</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>]</code> | assume_role_with_web_identity block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.customCaBundle">custom_ca_bundle</a></code> | <code>str</code> | File containing custom root and intermediate certificates. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.defaultTags">default_tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>]</code> | default_tags block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.ec2MetadataServiceEndpoint">ec2_metadata_service_endpoint</a></code> | <code>str</code> | Address of the EC2 metadata service endpoint to use. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT` environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.ec2MetadataServiceEndpointMode">ec2_metadata_service_endpoint_mode</a></code> | <code>str</code> | Protocol to use with EC2 metadata service endpoint.Valid values are `IPv4` and `IPv6`. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE` environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.endpoints">endpoints</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>]</code> | endpoints block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.forbiddenAccountIds">forbidden_account_ids</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#forbidden_account_ids \| AwsProvider#forbidden_account_ids}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.httpProxy">http_proxy</a></code> | <code>str</code> | URL of a proxy to use for HTTP requests when accessing the AWS API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.httpsProxy">https_proxy</a></code> | <code>str</code> | URL of a proxy to use for HTTPS requests when accessing the AWS API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.ignoreTags">ignore_tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>]</code> | ignore_tags block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.insecure">insecure</a></code> | <code>bool \| cdktn.IResolvable</code> | Explicitly allow the provider to perform "insecure" SSL requests. If omitted, default value is `false`. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.maxRetries">max_retries</a></code> | <code>typing.Union[int, float]</code> | The maximum number of times an AWS API request is being executed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.noProxy">no_proxy</a></code> | <code>str</code> | Comma-separated list of hosts that should not use HTTP or HTTPS proxies. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.profile">profile</a></code> | <code>str</code> | The profile for API operations. If not set, the default profile created with `aws configure` will be used. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.region">region</a></code> | <code>str</code> | The region where AWS operations will take place. Examples are us-east-1, us-west-2, etc. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.retryMode">retry_mode</a></code> | <code>str</code> | Specifies how retries are attempted. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.s3UsEast1RegionalEndpoint">s3_us_east1_regional_endpoint</a></code> | <code>str</code> | Specifies whether S3 API calls in the `us-east-1` region use the legacy global endpoint or a regional endpoint. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.s3UsePathStyle">s3_use_path_style</a></code> | <code>bool \| cdktn.IResolvable</code> | Set this to true to enable the request to use path-style addressing, i.e., https://s3.amazonaws.com/BUCKET/KEY. By default, the S3 client will use virtual hosted bucket addressing when possible (https://BUCKET.s3.amazonaws.com/KEY). Specific to the Amazon S3 service. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.secretKey">secret_key</a></code> | <code>str</code> | The secret key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.sharedConfigFiles">shared_config_files</a></code> | <code>typing.List[str]</code> | List of paths to shared config files. If not set, defaults to [~/.aws/config]. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.sharedCredentialsFiles">shared_credentials_files</a></code> | <code>typing.List[str]</code> | List of paths to shared credentials files. If not set, defaults to [~/.aws/credentials]. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.skipCredentialsValidation">skip_credentials_validation</a></code> | <code>bool \| cdktn.IResolvable</code> | Skip the credentials validation via STS API. Used for AWS API implementations that do not have STS available/implemented. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.skipMetadataApiCheck">skip_metadata_api_check</a></code> | <code>str</code> | Skip the AWS Metadata API check. Used for AWS API implementations that do not have a metadata api endpoint. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.skipRegionValidation">skip_region_validation</a></code> | <code>bool \| cdktn.IResolvable</code> | Skip static validation of region name. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.skipRequestingAccountId">skip_requesting_account_id</a></code> | <code>bool \| cdktn.IResolvable</code> | Skip requesting the account ID. Used for AWS API implementations that do not have IAM/STS API and/or metadata API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.stsRegion">sts_region</a></code> | <code>str</code> | The region where AWS STS operations will take place. Examples are us-east-1 and us-west-2. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.tagPolicyCompliance">tag_policy_compliance</a></code> | <code>str</code> | The severity with which to enforce organizational tagging policies on resources managed by this provider instance. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.token">token</a></code> | <code>str</code> | session token. A session token is only required if you are using temporary security credentials. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.tokenBucketRateLimiterCapacity">token_bucket_rate_limiter_capacity</a></code> | <code>typing.Union[int, float]</code> | The capacity of the AWS SDK's token bucket rate limiter. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.useDualstackEndpoint">use_dualstack_endpoint</a></code> | <code>bool \| cdktn.IResolvable</code> | Resolve an endpoint with DualStack capability. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.useFipsEndpoint">use_fips_endpoint</a></code> | <code>bool \| cdktn.IResolvable</code> | Resolve an endpoint with FIPS capability. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.userAgent">user_agent</a></code> | <code>typing.List[str]</code> | Product details to append to the User-Agent string sent in all AWS API calls. |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.id"></a>

- *Type:* str

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `access_key`<sup>Optional</sup> <a name="access_key" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.accessKey"></a>

- *Type:* str

The access key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#access_key | AwsProvider#access_key}

---

##### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.alias"></a>

- *Type:* str

Alias name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#alias | AwsProvider#alias}

---

##### `allowed_account_ids`<sup>Optional</sup> <a name="allowed_account_ids" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.allowedAccountIds"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#allowed_account_ids | AwsProvider#allowed_account_ids}.

---

##### `assume_role`<sup>Optional</sup> <a name="assume_role" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.assumeRole"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>]

assume_role block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#assume_role | AwsProvider#assume_role}

---

##### `assume_role_with_web_identity`<sup>Optional</sup> <a name="assume_role_with_web_identity" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.assumeRoleWithWebIdentity"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>]

assume_role_with_web_identity block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#assume_role_with_web_identity | AwsProvider#assume_role_with_web_identity}

---

##### `custom_ca_bundle`<sup>Optional</sup> <a name="custom_ca_bundle" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.customCaBundle"></a>

- *Type:* str

File containing custom root and intermediate certificates.

Can also be configured using the `AWS_CA_BUNDLE` environment variable. (Setting `ca_bundle` in the shared config file is not supported.)

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#custom_ca_bundle | AwsProvider#custom_ca_bundle}

---

##### `default_tags`<sup>Optional</sup> <a name="default_tags" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.defaultTags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>]

default_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#default_tags | AwsProvider#default_tags}

---

##### `ec2_metadata_service_endpoint`<sup>Optional</sup> <a name="ec2_metadata_service_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.ec2MetadataServiceEndpoint"></a>

- *Type:* str

Address of the EC2 metadata service endpoint to use. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2_metadata_service_endpoint | AwsProvider#ec2_metadata_service_endpoint}

---

##### `ec2_metadata_service_endpoint_mode`<sup>Optional</sup> <a name="ec2_metadata_service_endpoint_mode" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.ec2MetadataServiceEndpointMode"></a>

- *Type:* str

Protocol to use with EC2 metadata service endpoint.Valid values are `IPv4` and `IPv6`. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2_metadata_service_endpoint_mode | AwsProvider#ec2_metadata_service_endpoint_mode}

---

##### `endpoints`<sup>Optional</sup> <a name="endpoints" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.endpoints"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>]

endpoints block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#endpoints | AwsProvider#endpoints}

---

##### `forbidden_account_ids`<sup>Optional</sup> <a name="forbidden_account_ids" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.forbiddenAccountIds"></a>

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#forbidden_account_ids | AwsProvider#forbidden_account_ids}.

---

##### `http_proxy`<sup>Optional</sup> <a name="http_proxy" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.httpProxy"></a>

- *Type:* str

URL of a proxy to use for HTTP requests when accessing the AWS API.

Can also be set using the `HTTP_PROXY` or `http_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#http_proxy | AwsProvider#http_proxy}

---

##### `https_proxy`<sup>Optional</sup> <a name="https_proxy" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.httpsProxy"></a>

- *Type:* str

URL of a proxy to use for HTTPS requests when accessing the AWS API.

Can also be set using the `HTTPS_PROXY` or `https_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#https_proxy | AwsProvider#https_proxy}

---

##### `ignore_tags`<sup>Optional</sup> <a name="ignore_tags" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.ignoreTags"></a>

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>]

ignore_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ignore_tags | AwsProvider#ignore_tags}

---

##### `insecure`<sup>Optional</sup> <a name="insecure" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.insecure"></a>

- *Type:* bool | cdktn.IResolvable

Explicitly allow the provider to perform "insecure" SSL requests. If omitted, default value is `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#insecure | AwsProvider#insecure}

---

##### `max_retries`<sup>Optional</sup> <a name="max_retries" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.maxRetries"></a>

- *Type:* typing.Union[int, float]

The maximum number of times an AWS API request is being executed.

If the API request still fails, an error is
thrown.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#max_retries | AwsProvider#max_retries}

---

##### `no_proxy`<sup>Optional</sup> <a name="no_proxy" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.noProxy"></a>

- *Type:* str

Comma-separated list of hosts that should not use HTTP or HTTPS proxies.

Can also be set using the `NO_PROXY` or `no_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#no_proxy | AwsProvider#no_proxy}

---

##### `profile`<sup>Optional</sup> <a name="profile" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.profile"></a>

- *Type:* str

The profile for API operations. If not set, the default profile created with `aws configure` will be used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#profile | AwsProvider#profile}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.region"></a>

- *Type:* str

The region where AWS operations will take place. Examples are us-east-1, us-west-2, etc.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#region | AwsProvider#region}

---

##### `retry_mode`<sup>Optional</sup> <a name="retry_mode" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.retryMode"></a>

- *Type:* str

Specifies how retries are attempted.

Valid values are `standard` and `adaptive`. Can also be configured using the `AWS_RETRY_MODE` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#retry_mode | AwsProvider#retry_mode}

---

##### `s3_us_east1_regional_endpoint`<sup>Optional</sup> <a name="s3_us_east1_regional_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.s3UsEast1RegionalEndpoint"></a>

- *Type:* str

Specifies whether S3 API calls in the `us-east-1` region use the legacy global endpoint or a regional endpoint.

Valid values are `legacy` or `regional`. Can also be configured using the `AWS_S3_US_EAST_1_REGIONAL_ENDPOINT` environment variable or the `s3_us_east_1_regional_endpoint` shared config file parameter

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3_us_east_1_regional_endpoint | AwsProvider#s3_us_east_1_regional_endpoint}

---

##### `s3_use_path_style`<sup>Optional</sup> <a name="s3_use_path_style" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.s3UsePathStyle"></a>

- *Type:* bool | cdktn.IResolvable

Set this to true to enable the request to use path-style addressing, i.e., https://s3.amazonaws.com/BUCKET/KEY. By default, the S3 client will use virtual hosted bucket addressing when possible (https://BUCKET.s3.amazonaws.com/KEY). Specific to the Amazon S3 service.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3_use_path_style | AwsProvider#s3_use_path_style}

---

##### `secret_key`<sup>Optional</sup> <a name="secret_key" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.secretKey"></a>

- *Type:* str

The secret key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#secret_key | AwsProvider#secret_key}

---

##### `shared_config_files`<sup>Optional</sup> <a name="shared_config_files" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.sharedConfigFiles"></a>

- *Type:* typing.List[str]

List of paths to shared config files. If not set, defaults to [~/.aws/config].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shared_config_files | AwsProvider#shared_config_files}

---

##### `shared_credentials_files`<sup>Optional</sup> <a name="shared_credentials_files" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.sharedCredentialsFiles"></a>

- *Type:* typing.List[str]

List of paths to shared credentials files. If not set, defaults to [~/.aws/credentials].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shared_credentials_files | AwsProvider#shared_credentials_files}

---

##### `skip_credentials_validation`<sup>Optional</sup> <a name="skip_credentials_validation" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.skipCredentialsValidation"></a>

- *Type:* bool | cdktn.IResolvable

Skip the credentials validation via STS API. Used for AWS API implementations that do not have STS available/implemented.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_credentials_validation | AwsProvider#skip_credentials_validation}

---

##### `skip_metadata_api_check`<sup>Optional</sup> <a name="skip_metadata_api_check" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.skipMetadataApiCheck"></a>

- *Type:* str

Skip the AWS Metadata API check. Used for AWS API implementations that do not have a metadata api endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_metadata_api_check | AwsProvider#skip_metadata_api_check}

---

##### `skip_region_validation`<sup>Optional</sup> <a name="skip_region_validation" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.skipRegionValidation"></a>

- *Type:* bool | cdktn.IResolvable

Skip static validation of region name.

Used by users of alternative AWS-like APIs or users w/ access to regions that are not public (yet).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_region_validation | AwsProvider#skip_region_validation}

---

##### `skip_requesting_account_id`<sup>Optional</sup> <a name="skip_requesting_account_id" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.skipRequestingAccountId"></a>

- *Type:* bool | cdktn.IResolvable

Skip requesting the account ID. Used for AWS API implementations that do not have IAM/STS API and/or metadata API.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_requesting_account_id | AwsProvider#skip_requesting_account_id}

---

##### `sts_region`<sup>Optional</sup> <a name="sts_region" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.stsRegion"></a>

- *Type:* str

The region where AWS STS operations will take place. Examples are us-east-1 and us-west-2.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sts_region | AwsProvider#sts_region}

---

##### `tag_policy_compliance`<sup>Optional</sup> <a name="tag_policy_compliance" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.tagPolicyCompliance"></a>

- *Type:* str

The severity with which to enforce organizational tagging policies on resources managed by this provider instance.

At this time this only includes compliance with required tag keys by resource type. Valid values are "error", "warning", and "disabled". When unset or "disabled", tag policy compliance will not be enforced by the provider. Can also be configured with the TF_AWS_TAG_POLICY_COMPLIANCE environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tag_policy_compliance | AwsProvider#tag_policy_compliance}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.token"></a>

- *Type:* str

session token. A session token is only required if you are using temporary security credentials.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#token | AwsProvider#token}

---

##### `token_bucket_rate_limiter_capacity`<sup>Optional</sup> <a name="token_bucket_rate_limiter_capacity" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.tokenBucketRateLimiterCapacity"></a>

- *Type:* typing.Union[int, float]

The capacity of the AWS SDK's token bucket rate limiter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#token_bucket_rate_limiter_capacity | AwsProvider#token_bucket_rate_limiter_capacity}

---

##### `use_dualstack_endpoint`<sup>Optional</sup> <a name="use_dualstack_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.useDualstackEndpoint"></a>

- *Type:* bool | cdktn.IResolvable

Resolve an endpoint with DualStack capability.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#use_dualstack_endpoint | AwsProvider#use_dualstack_endpoint}

---

##### `use_fips_endpoint`<sup>Optional</sup> <a name="use_fips_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.useFipsEndpoint"></a>

- *Type:* bool | cdktn.IResolvable

Resolve an endpoint with FIPS capability.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#use_fips_endpoint | AwsProvider#use_fips_endpoint}

---

##### `user_agent`<sup>Optional</sup> <a name="user_agent" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.userAgent"></a>

- *Type:* typing.List[str]

Product details to append to the User-Agent string sent in all AWS API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#user_agent | AwsProvider#user_agent}

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toString">to_string</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.with">with</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.addOverride">add_override</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId">override_logical_id</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetOverrideLogicalId">reset_override_logical_id</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toHclTerraform">to_hcl_terraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toMetadata">to_metadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toTerraform">to_terraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAccessKey">reset_access_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAlias">reset_alias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAllowedAccountIds">reset_allowed_account_ids</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAssumeRole">reset_assume_role</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAssumeRoleWithWebIdentity">reset_assume_role_with_web_identity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetCustomCaBundle">reset_custom_ca_bundle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetDefaultTags">reset_default_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpoint">reset_ec2_metadata_service_endpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpointMode">reset_ec2_metadata_service_endpoint_mode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEndpoints">reset_endpoints</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetForbiddenAccountIds">reset_forbidden_account_ids</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetHttpProxy">reset_http_proxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetHttpsProxy">reset_https_proxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetIgnoreTags">reset_ignore_tags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetInsecure">reset_insecure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetMaxRetries">reset_max_retries</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetNoProxy">reset_no_proxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetProfile">reset_profile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetRegion">reset_region</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetRetryMode">reset_retry_mode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetS3UsEast1RegionalEndpoint">reset_s3_us_east1_regional_endpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetS3UsePathStyle">reset_s3_use_path_style</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSecretKey">reset_secret_key</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSharedConfigFiles">reset_shared_config_files</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSharedCredentialsFiles">reset_shared_credentials_files</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipCredentialsValidation">reset_skip_credentials_validation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipMetadataApiCheck">reset_skip_metadata_api_check</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipRegionValidation">reset_skip_region_validation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipRequestingAccountId">reset_skip_requesting_account_id</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetStsRegion">reset_sts_region</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetTagPolicyCompliance">reset_tag_policy_compliance</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetToken">reset_token</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetTokenBucketRateLimiterCapacity">reset_token_bucket_rate_limiter_capacity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUseDualstackEndpoint">reset_use_dualstack_endpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUseFipsEndpoint">reset_use_fips_endpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUserAgent">reset_user_agent</a></code> | *No description.* |

---

##### `to_string` <a name="to_string" id="@cdktn/provider-aws.provider.AwsProvider.toString"></a>

```python
def to_string() -> str
```

Returns a string representation of this construct.

##### `with` <a name="with" id="@cdktn/provider-aws.provider.AwsProvider.with"></a>

```python
def with(
  mixins: *IMixin
) -> IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.provider.AwsProvider.with.parameter.mixins"></a>

- *Type:* *constructs.IMixin

The mixins to apply.

---

##### `add_override` <a name="add_override" id="@cdktn/provider-aws.provider.AwsProvider.addOverride"></a>

```python
def add_override(
  path: str,
  value: typing.Any
) -> None
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.provider.AwsProvider.addOverride.parameter.path"></a>

- *Type:* str

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.provider.AwsProvider.addOverride.parameter.value"></a>

- *Type:* typing.Any

---

##### `override_logical_id` <a name="override_logical_id" id="@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId"></a>

```python
def override_logical_id(
  new_logical_id: str
) -> None
```

Overrides the auto-generated logical ID with a specific ID.

###### `new_logical_id`<sup>Required</sup> <a name="new_logical_id" id="@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* str

The new logical ID to use for this stack element.

---

##### `reset_override_logical_id` <a name="reset_override_logical_id" id="@cdktn/provider-aws.provider.AwsProvider.resetOverrideLogicalId"></a>

```python
def reset_override_logical_id() -> None
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `to_hcl_terraform` <a name="to_hcl_terraform" id="@cdktn/provider-aws.provider.AwsProvider.toHclTerraform"></a>

```python
def to_hcl_terraform() -> typing.Any
```

##### `to_metadata` <a name="to_metadata" id="@cdktn/provider-aws.provider.AwsProvider.toMetadata"></a>

```python
def to_metadata() -> typing.Any
```

##### `to_terraform` <a name="to_terraform" id="@cdktn/provider-aws.provider.AwsProvider.toTerraform"></a>

```python
def to_terraform() -> typing.Any
```

Adds this resource to the terraform JSON output.

##### `reset_access_key` <a name="reset_access_key" id="@cdktn/provider-aws.provider.AwsProvider.resetAccessKey"></a>

```python
def reset_access_key() -> None
```

##### `reset_alias` <a name="reset_alias" id="@cdktn/provider-aws.provider.AwsProvider.resetAlias"></a>

```python
def reset_alias() -> None
```

##### `reset_allowed_account_ids` <a name="reset_allowed_account_ids" id="@cdktn/provider-aws.provider.AwsProvider.resetAllowedAccountIds"></a>

```python
def reset_allowed_account_ids() -> None
```

##### `reset_assume_role` <a name="reset_assume_role" id="@cdktn/provider-aws.provider.AwsProvider.resetAssumeRole"></a>

```python
def reset_assume_role() -> None
```

##### `reset_assume_role_with_web_identity` <a name="reset_assume_role_with_web_identity" id="@cdktn/provider-aws.provider.AwsProvider.resetAssumeRoleWithWebIdentity"></a>

```python
def reset_assume_role_with_web_identity() -> None
```

##### `reset_custom_ca_bundle` <a name="reset_custom_ca_bundle" id="@cdktn/provider-aws.provider.AwsProvider.resetCustomCaBundle"></a>

```python
def reset_custom_ca_bundle() -> None
```

##### `reset_default_tags` <a name="reset_default_tags" id="@cdktn/provider-aws.provider.AwsProvider.resetDefaultTags"></a>

```python
def reset_default_tags() -> None
```

##### `reset_ec2_metadata_service_endpoint` <a name="reset_ec2_metadata_service_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpoint"></a>

```python
def reset_ec2_metadata_service_endpoint() -> None
```

##### `reset_ec2_metadata_service_endpoint_mode` <a name="reset_ec2_metadata_service_endpoint_mode" id="@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpointMode"></a>

```python
def reset_ec2_metadata_service_endpoint_mode() -> None
```

##### `reset_endpoints` <a name="reset_endpoints" id="@cdktn/provider-aws.provider.AwsProvider.resetEndpoints"></a>

```python
def reset_endpoints() -> None
```

##### `reset_forbidden_account_ids` <a name="reset_forbidden_account_ids" id="@cdktn/provider-aws.provider.AwsProvider.resetForbiddenAccountIds"></a>

```python
def reset_forbidden_account_ids() -> None
```

##### `reset_http_proxy` <a name="reset_http_proxy" id="@cdktn/provider-aws.provider.AwsProvider.resetHttpProxy"></a>

```python
def reset_http_proxy() -> None
```

##### `reset_https_proxy` <a name="reset_https_proxy" id="@cdktn/provider-aws.provider.AwsProvider.resetHttpsProxy"></a>

```python
def reset_https_proxy() -> None
```

##### `reset_ignore_tags` <a name="reset_ignore_tags" id="@cdktn/provider-aws.provider.AwsProvider.resetIgnoreTags"></a>

```python
def reset_ignore_tags() -> None
```

##### `reset_insecure` <a name="reset_insecure" id="@cdktn/provider-aws.provider.AwsProvider.resetInsecure"></a>

```python
def reset_insecure() -> None
```

##### `reset_max_retries` <a name="reset_max_retries" id="@cdktn/provider-aws.provider.AwsProvider.resetMaxRetries"></a>

```python
def reset_max_retries() -> None
```

##### `reset_no_proxy` <a name="reset_no_proxy" id="@cdktn/provider-aws.provider.AwsProvider.resetNoProxy"></a>

```python
def reset_no_proxy() -> None
```

##### `reset_profile` <a name="reset_profile" id="@cdktn/provider-aws.provider.AwsProvider.resetProfile"></a>

```python
def reset_profile() -> None
```

##### `reset_region` <a name="reset_region" id="@cdktn/provider-aws.provider.AwsProvider.resetRegion"></a>

```python
def reset_region() -> None
```

##### `reset_retry_mode` <a name="reset_retry_mode" id="@cdktn/provider-aws.provider.AwsProvider.resetRetryMode"></a>

```python
def reset_retry_mode() -> None
```

##### `reset_s3_us_east1_regional_endpoint` <a name="reset_s3_us_east1_regional_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetS3UsEast1RegionalEndpoint"></a>

```python
def reset_s3_us_east1_regional_endpoint() -> None
```

##### `reset_s3_use_path_style` <a name="reset_s3_use_path_style" id="@cdktn/provider-aws.provider.AwsProvider.resetS3UsePathStyle"></a>

```python
def reset_s3_use_path_style() -> None
```

##### `reset_secret_key` <a name="reset_secret_key" id="@cdktn/provider-aws.provider.AwsProvider.resetSecretKey"></a>

```python
def reset_secret_key() -> None
```

##### `reset_shared_config_files` <a name="reset_shared_config_files" id="@cdktn/provider-aws.provider.AwsProvider.resetSharedConfigFiles"></a>

```python
def reset_shared_config_files() -> None
```

##### `reset_shared_credentials_files` <a name="reset_shared_credentials_files" id="@cdktn/provider-aws.provider.AwsProvider.resetSharedCredentialsFiles"></a>

```python
def reset_shared_credentials_files() -> None
```

##### `reset_skip_credentials_validation` <a name="reset_skip_credentials_validation" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipCredentialsValidation"></a>

```python
def reset_skip_credentials_validation() -> None
```

##### `reset_skip_metadata_api_check` <a name="reset_skip_metadata_api_check" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipMetadataApiCheck"></a>

```python
def reset_skip_metadata_api_check() -> None
```

##### `reset_skip_region_validation` <a name="reset_skip_region_validation" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipRegionValidation"></a>

```python
def reset_skip_region_validation() -> None
```

##### `reset_skip_requesting_account_id` <a name="reset_skip_requesting_account_id" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipRequestingAccountId"></a>

```python
def reset_skip_requesting_account_id() -> None
```

##### `reset_sts_region` <a name="reset_sts_region" id="@cdktn/provider-aws.provider.AwsProvider.resetStsRegion"></a>

```python
def reset_sts_region() -> None
```

##### `reset_tag_policy_compliance` <a name="reset_tag_policy_compliance" id="@cdktn/provider-aws.provider.AwsProvider.resetTagPolicyCompliance"></a>

```python
def reset_tag_policy_compliance() -> None
```

##### `reset_token` <a name="reset_token" id="@cdktn/provider-aws.provider.AwsProvider.resetToken"></a>

```python
def reset_token() -> None
```

##### `reset_token_bucket_rate_limiter_capacity` <a name="reset_token_bucket_rate_limiter_capacity" id="@cdktn/provider-aws.provider.AwsProvider.resetTokenBucketRateLimiterCapacity"></a>

```python
def reset_token_bucket_rate_limiter_capacity() -> None
```

##### `reset_use_dualstack_endpoint` <a name="reset_use_dualstack_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetUseDualstackEndpoint"></a>

```python
def reset_use_dualstack_endpoint() -> None
```

##### `reset_use_fips_endpoint` <a name="reset_use_fips_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetUseFipsEndpoint"></a>

```python
def reset_use_fips_endpoint() -> None
```

##### `reset_user_agent` <a name="reset_user_agent" id="@cdktn/provider-aws.provider.AwsProvider.resetUserAgent"></a>

```python
def reset_user_agent() -> None
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isConstruct">is_construct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isTerraformElement">is_terraform_element</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider">is_terraform_provider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport">generate_config_for_import</a></code> | Generates CDKTN code for importing a AwsProvider resource upon running "cdktn plan <stack-name>". |

---

##### `is_construct` <a name="is_construct" id="@cdktn/provider-aws.provider.AwsProvider.isConstruct"></a>

```python
from cdktn_provider_aws import provider

provider.AwsProvider.is_construct(
  x: typing.Any
)
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.provider.AwsProvider.isConstruct.parameter.x"></a>

- *Type:* typing.Any

Any object.

---

##### `is_terraform_element` <a name="is_terraform_element" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformElement"></a>

```python
from cdktn_provider_aws import provider

provider.AwsProvider.is_terraform_element(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformElement.parameter.x"></a>

- *Type:* typing.Any

---

##### `is_terraform_provider` <a name="is_terraform_provider" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider"></a>

```python
from cdktn_provider_aws import provider

provider.AwsProvider.is_terraform_provider(
  x: typing.Any
)
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider.parameter.x"></a>

- *Type:* typing.Any

---

##### `generate_config_for_import` <a name="generate_config_for_import" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport"></a>

```python
from cdktn_provider_aws import provider

provider.AwsProvider.generate_config_for_import(
  scope: Construct,
  import_to_id: str,
  import_from_id: str,
  provider: TerraformProvider = None
)
```

Generates CDKTN code for importing a AwsProvider resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* constructs.Construct

The scope in which to define this construct.

---

###### `import_to_id`<sup>Required</sup> <a name="import_to_id" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* str

The construct id used in the generated config for the AwsProvider to import.

---

###### `import_from_id`<sup>Required</sup> <a name="import_from_id" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* str

The id of the existing AwsProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* cdktn.TerraformProvider

? Optional instance of the provider where the AwsProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.node">node</a></code> | <code>constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.cdktfStack">cdktf_stack</a></code> | <code>cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.fqn">fqn</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.friendlyUniqueId">friendly_unique_id</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.metaAttributes">meta_attributes</a></code> | <code>typing.Mapping[typing.Any]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformResourceType">terraform_resource_type</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformGeneratorMetadata">terraform_generator_metadata</a></code> | <code>cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformProviderSource">terraform_provider_source</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.alias">alias</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.functions">functions</a></code> | <code>cdktn_provider_aws.providerFunctions.AwsProviderFunctions</code> | Provider-defined functions of the aws provider. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.accessKeyInput">access_key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.aliasInput">alias_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIdsInput">allowed_account_ids_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleInput">assume_role_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentityInput">assume_role_with_web_identity_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.customCaBundleInput">custom_ca_bundle_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.defaultTagsInput">default_tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointInput">ec2_metadata_service_endpoint_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointModeInput">ec2_metadata_service_endpoint_mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.endpointsInput">endpoints_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIdsInput">forbidden_account_ids_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpProxyInput">http_proxy_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpsProxyInput">https_proxy_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ignoreTagsInput">ignore_tags_input</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.insecureInput">insecure_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.maxRetriesInput">max_retries_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.noProxyInput">no_proxy_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.profileInput">profile_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.regionInput">region_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.retryModeInput">retry_mode_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpointInput">s3_us_east1_regional_endpoint_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyleInput">s3_use_path_style_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.secretKeyInput">secret_key_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFilesInput">shared_config_files_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFilesInput">shared_credentials_files_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidationInput">skip_credentials_validation_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheckInput">skip_metadata_api_check_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidationInput">skip_region_validation_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountIdInput">skip_requesting_account_id_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.stsRegionInput">sts_region_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyComplianceInput">tag_policy_compliance_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacityInput">token_bucket_rate_limiter_capacity_input</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenInput">token_input</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpointInput">use_dualstack_endpoint_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpointInput">use_fips_endpoint_input</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.userAgentInput">user_agent_input</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.accessKey">access_key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIds">allowed_account_ids</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRole">assume_role</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentity">assume_role_with_web_identity</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.customCaBundle">custom_ca_bundle</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.defaultTags">default_tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpoint">ec2_metadata_service_endpoint</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointMode">ec2_metadata_service_endpoint_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.endpoints">endpoints</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIds">forbidden_account_ids</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpProxy">http_proxy</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpsProxy">https_proxy</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ignoreTags">ignore_tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.insecure">insecure</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.maxRetries">max_retries</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.noProxy">no_proxy</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.profile">profile</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.region">region</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.retryMode">retry_mode</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpoint">s3_us_east1_regional_endpoint</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyle">s3_use_path_style</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.secretKey">secret_key</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFiles">shared_config_files</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFiles">shared_credentials_files</a></code> | <code>typing.List[str]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidation">skip_credentials_validation</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheck">skip_metadata_api_check</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidation">skip_region_validation</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountId">skip_requesting_account_id</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.stsRegion">sts_region</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyCompliance">tag_policy_compliance</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.token">token</a></code> | <code>str</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacity">token_bucket_rate_limiter_capacity</a></code> | <code>typing.Union[int, float]</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpoint">use_dualstack_endpoint</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpoint">use_fips_endpoint</a></code> | <code>bool \| cdktn.IResolvable</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.userAgent">user_agent</a></code> | <code>typing.List[str]</code> | *No description.* |

---

##### `node`<sup>Required</sup> <a name="node" id="@cdktn/provider-aws.provider.AwsProvider.property.node"></a>

```python
node: Node
```

- *Type:* constructs.Node

The tree node.

---

##### `cdktf_stack`<sup>Required</sup> <a name="cdktf_stack" id="@cdktn/provider-aws.provider.AwsProvider.property.cdktfStack"></a>

```python
cdktf_stack: TerraformStack
```

- *Type:* cdktn.TerraformStack

---

##### `fqn`<sup>Required</sup> <a name="fqn" id="@cdktn/provider-aws.provider.AwsProvider.property.fqn"></a>

```python
fqn: str
```

- *Type:* str

---

##### `friendly_unique_id`<sup>Required</sup> <a name="friendly_unique_id" id="@cdktn/provider-aws.provider.AwsProvider.property.friendlyUniqueId"></a>

```python
friendly_unique_id: str
```

- *Type:* str

---

##### `meta_attributes`<sup>Required</sup> <a name="meta_attributes" id="@cdktn/provider-aws.provider.AwsProvider.property.metaAttributes"></a>

```python
meta_attributes: typing.Mapping[typing.Any]
```

- *Type:* typing.Mapping[typing.Any]

---

##### `terraform_resource_type`<sup>Required</sup> <a name="terraform_resource_type" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformResourceType"></a>

```python
terraform_resource_type: str
```

- *Type:* str

---

##### `terraform_generator_metadata`<sup>Optional</sup> <a name="terraform_generator_metadata" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformGeneratorMetadata"></a>

```python
terraform_generator_metadata: TerraformProviderGeneratorMetadata
```

- *Type:* cdktn.TerraformProviderGeneratorMetadata

---

##### `terraform_provider_source`<sup>Optional</sup> <a name="terraform_provider_source" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformProviderSource"></a>

```python
terraform_provider_source: str
```

- *Type:* str

---

##### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-aws.provider.AwsProvider.property.alias"></a>

```python
alias: str
```

- *Type:* str

---

##### `functions`<sup>Required</sup> <a name="functions" id="@cdktn/provider-aws.provider.AwsProvider.property.functions"></a>

```python
functions: AwsProviderFunctions
```

- *Type:* cdktn_provider_aws.providerFunctions.AwsProviderFunctions

Provider-defined functions of the aws provider.

---

##### `access_key_input`<sup>Optional</sup> <a name="access_key_input" id="@cdktn/provider-aws.provider.AwsProvider.property.accessKeyInput"></a>

```python
access_key_input: str
```

- *Type:* str

---

##### `alias_input`<sup>Optional</sup> <a name="alias_input" id="@cdktn/provider-aws.provider.AwsProvider.property.aliasInput"></a>

```python
alias_input: str
```

- *Type:* str

---

##### `allowed_account_ids_input`<sup>Optional</sup> <a name="allowed_account_ids_input" id="@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIdsInput"></a>

```python
allowed_account_ids_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `assume_role_input`<sup>Optional</sup> <a name="assume_role_input" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleInput"></a>

```python
assume_role_input: IResolvable | typing.List[AwsProviderAssumeRole]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>]

---

##### `assume_role_with_web_identity_input`<sup>Optional</sup> <a name="assume_role_with_web_identity_input" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentityInput"></a>

```python
assume_role_with_web_identity_input: IResolvable | typing.List[AwsProviderAssumeRoleWithWebIdentity]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>]

---

##### `custom_ca_bundle_input`<sup>Optional</sup> <a name="custom_ca_bundle_input" id="@cdktn/provider-aws.provider.AwsProvider.property.customCaBundleInput"></a>

```python
custom_ca_bundle_input: str
```

- *Type:* str

---

##### `default_tags_input`<sup>Optional</sup> <a name="default_tags_input" id="@cdktn/provider-aws.provider.AwsProvider.property.defaultTagsInput"></a>

```python
default_tags_input: IResolvable | typing.List[AwsProviderDefaultTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>]

---

##### `ec2_metadata_service_endpoint_input`<sup>Optional</sup> <a name="ec2_metadata_service_endpoint_input" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointInput"></a>

```python
ec2_metadata_service_endpoint_input: str
```

- *Type:* str

---

##### `ec2_metadata_service_endpoint_mode_input`<sup>Optional</sup> <a name="ec2_metadata_service_endpoint_mode_input" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointModeInput"></a>

```python
ec2_metadata_service_endpoint_mode_input: str
```

- *Type:* str

---

##### `endpoints_input`<sup>Optional</sup> <a name="endpoints_input" id="@cdktn/provider-aws.provider.AwsProvider.property.endpointsInput"></a>

```python
endpoints_input: IResolvable | typing.List[AwsProviderEndpoints]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>]

---

##### `forbidden_account_ids_input`<sup>Optional</sup> <a name="forbidden_account_ids_input" id="@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIdsInput"></a>

```python
forbidden_account_ids_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `http_proxy_input`<sup>Optional</sup> <a name="http_proxy_input" id="@cdktn/provider-aws.provider.AwsProvider.property.httpProxyInput"></a>

```python
http_proxy_input: str
```

- *Type:* str

---

##### `https_proxy_input`<sup>Optional</sup> <a name="https_proxy_input" id="@cdktn/provider-aws.provider.AwsProvider.property.httpsProxyInput"></a>

```python
https_proxy_input: str
```

- *Type:* str

---

##### `ignore_tags_input`<sup>Optional</sup> <a name="ignore_tags_input" id="@cdktn/provider-aws.provider.AwsProvider.property.ignoreTagsInput"></a>

```python
ignore_tags_input: IResolvable | typing.List[AwsProviderIgnoreTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>]

---

##### `insecure_input`<sup>Optional</sup> <a name="insecure_input" id="@cdktn/provider-aws.provider.AwsProvider.property.insecureInput"></a>

```python
insecure_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `max_retries_input`<sup>Optional</sup> <a name="max_retries_input" id="@cdktn/provider-aws.provider.AwsProvider.property.maxRetriesInput"></a>

```python
max_retries_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `no_proxy_input`<sup>Optional</sup> <a name="no_proxy_input" id="@cdktn/provider-aws.provider.AwsProvider.property.noProxyInput"></a>

```python
no_proxy_input: str
```

- *Type:* str

---

##### `profile_input`<sup>Optional</sup> <a name="profile_input" id="@cdktn/provider-aws.provider.AwsProvider.property.profileInput"></a>

```python
profile_input: str
```

- *Type:* str

---

##### `region_input`<sup>Optional</sup> <a name="region_input" id="@cdktn/provider-aws.provider.AwsProvider.property.regionInput"></a>

```python
region_input: str
```

- *Type:* str

---

##### `retry_mode_input`<sup>Optional</sup> <a name="retry_mode_input" id="@cdktn/provider-aws.provider.AwsProvider.property.retryModeInput"></a>

```python
retry_mode_input: str
```

- *Type:* str

---

##### `s3_us_east1_regional_endpoint_input`<sup>Optional</sup> <a name="s3_us_east1_regional_endpoint_input" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpointInput"></a>

```python
s3_us_east1_regional_endpoint_input: str
```

- *Type:* str

---

##### `s3_use_path_style_input`<sup>Optional</sup> <a name="s3_use_path_style_input" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyleInput"></a>

```python
s3_use_path_style_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `secret_key_input`<sup>Optional</sup> <a name="secret_key_input" id="@cdktn/provider-aws.provider.AwsProvider.property.secretKeyInput"></a>

```python
secret_key_input: str
```

- *Type:* str

---

##### `shared_config_files_input`<sup>Optional</sup> <a name="shared_config_files_input" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFilesInput"></a>

```python
shared_config_files_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `shared_credentials_files_input`<sup>Optional</sup> <a name="shared_credentials_files_input" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFilesInput"></a>

```python
shared_credentials_files_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `skip_credentials_validation_input`<sup>Optional</sup> <a name="skip_credentials_validation_input" id="@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidationInput"></a>

```python
skip_credentials_validation_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `skip_metadata_api_check_input`<sup>Optional</sup> <a name="skip_metadata_api_check_input" id="@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheckInput"></a>

```python
skip_metadata_api_check_input: str
```

- *Type:* str

---

##### `skip_region_validation_input`<sup>Optional</sup> <a name="skip_region_validation_input" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidationInput"></a>

```python
skip_region_validation_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `skip_requesting_account_id_input`<sup>Optional</sup> <a name="skip_requesting_account_id_input" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountIdInput"></a>

```python
skip_requesting_account_id_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `sts_region_input`<sup>Optional</sup> <a name="sts_region_input" id="@cdktn/provider-aws.provider.AwsProvider.property.stsRegionInput"></a>

```python
sts_region_input: str
```

- *Type:* str

---

##### `tag_policy_compliance_input`<sup>Optional</sup> <a name="tag_policy_compliance_input" id="@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyComplianceInput"></a>

```python
tag_policy_compliance_input: str
```

- *Type:* str

---

##### `token_bucket_rate_limiter_capacity_input`<sup>Optional</sup> <a name="token_bucket_rate_limiter_capacity_input" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacityInput"></a>

```python
token_bucket_rate_limiter_capacity_input: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `token_input`<sup>Optional</sup> <a name="token_input" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenInput"></a>

```python
token_input: str
```

- *Type:* str

---

##### `use_dualstack_endpoint_input`<sup>Optional</sup> <a name="use_dualstack_endpoint_input" id="@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpointInput"></a>

```python
use_dualstack_endpoint_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `use_fips_endpoint_input`<sup>Optional</sup> <a name="use_fips_endpoint_input" id="@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpointInput"></a>

```python
use_fips_endpoint_input: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `user_agent_input`<sup>Optional</sup> <a name="user_agent_input" id="@cdktn/provider-aws.provider.AwsProvider.property.userAgentInput"></a>

```python
user_agent_input: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `access_key`<sup>Optional</sup> <a name="access_key" id="@cdktn/provider-aws.provider.AwsProvider.property.accessKey"></a>

```python
access_key: str
```

- *Type:* str

---

##### `allowed_account_ids`<sup>Optional</sup> <a name="allowed_account_ids" id="@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIds"></a>

```python
allowed_account_ids: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `assume_role`<sup>Optional</sup> <a name="assume_role" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRole"></a>

```python
assume_role: IResolvable | typing.List[AwsProviderAssumeRole]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>]

---

##### `assume_role_with_web_identity`<sup>Optional</sup> <a name="assume_role_with_web_identity" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentity"></a>

```python
assume_role_with_web_identity: IResolvable | typing.List[AwsProviderAssumeRoleWithWebIdentity]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>]

---

##### `custom_ca_bundle`<sup>Optional</sup> <a name="custom_ca_bundle" id="@cdktn/provider-aws.provider.AwsProvider.property.customCaBundle"></a>

```python
custom_ca_bundle: str
```

- *Type:* str

---

##### `default_tags`<sup>Optional</sup> <a name="default_tags" id="@cdktn/provider-aws.provider.AwsProvider.property.defaultTags"></a>

```python
default_tags: IResolvable | typing.List[AwsProviderDefaultTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>]

---

##### `ec2_metadata_service_endpoint`<sup>Optional</sup> <a name="ec2_metadata_service_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpoint"></a>

```python
ec2_metadata_service_endpoint: str
```

- *Type:* str

---

##### `ec2_metadata_service_endpoint_mode`<sup>Optional</sup> <a name="ec2_metadata_service_endpoint_mode" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointMode"></a>

```python
ec2_metadata_service_endpoint_mode: str
```

- *Type:* str

---

##### `endpoints`<sup>Optional</sup> <a name="endpoints" id="@cdktn/provider-aws.provider.AwsProvider.property.endpoints"></a>

```python
endpoints: IResolvable | typing.List[AwsProviderEndpoints]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>]

---

##### `forbidden_account_ids`<sup>Optional</sup> <a name="forbidden_account_ids" id="@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIds"></a>

```python
forbidden_account_ids: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `http_proxy`<sup>Optional</sup> <a name="http_proxy" id="@cdktn/provider-aws.provider.AwsProvider.property.httpProxy"></a>

```python
http_proxy: str
```

- *Type:* str

---

##### `https_proxy`<sup>Optional</sup> <a name="https_proxy" id="@cdktn/provider-aws.provider.AwsProvider.property.httpsProxy"></a>

```python
https_proxy: str
```

- *Type:* str

---

##### `ignore_tags`<sup>Optional</sup> <a name="ignore_tags" id="@cdktn/provider-aws.provider.AwsProvider.property.ignoreTags"></a>

```python
ignore_tags: IResolvable | typing.List[AwsProviderIgnoreTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>]

---

##### `insecure`<sup>Optional</sup> <a name="insecure" id="@cdktn/provider-aws.provider.AwsProvider.property.insecure"></a>

```python
insecure: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `max_retries`<sup>Optional</sup> <a name="max_retries" id="@cdktn/provider-aws.provider.AwsProvider.property.maxRetries"></a>

```python
max_retries: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `no_proxy`<sup>Optional</sup> <a name="no_proxy" id="@cdktn/provider-aws.provider.AwsProvider.property.noProxy"></a>

```python
no_proxy: str
```

- *Type:* str

---

##### `profile`<sup>Optional</sup> <a name="profile" id="@cdktn/provider-aws.provider.AwsProvider.property.profile"></a>

```python
profile: str
```

- *Type:* str

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.provider.AwsProvider.property.region"></a>

```python
region: str
```

- *Type:* str

---

##### `retry_mode`<sup>Optional</sup> <a name="retry_mode" id="@cdktn/provider-aws.provider.AwsProvider.property.retryMode"></a>

```python
retry_mode: str
```

- *Type:* str

---

##### `s3_us_east1_regional_endpoint`<sup>Optional</sup> <a name="s3_us_east1_regional_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpoint"></a>

```python
s3_us_east1_regional_endpoint: str
```

- *Type:* str

---

##### `s3_use_path_style`<sup>Optional</sup> <a name="s3_use_path_style" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyle"></a>

```python
s3_use_path_style: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `secret_key`<sup>Optional</sup> <a name="secret_key" id="@cdktn/provider-aws.provider.AwsProvider.property.secretKey"></a>

```python
secret_key: str
```

- *Type:* str

---

##### `shared_config_files`<sup>Optional</sup> <a name="shared_config_files" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFiles"></a>

```python
shared_config_files: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `shared_credentials_files`<sup>Optional</sup> <a name="shared_credentials_files" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFiles"></a>

```python
shared_credentials_files: typing.List[str]
```

- *Type:* typing.List[str]

---

##### `skip_credentials_validation`<sup>Optional</sup> <a name="skip_credentials_validation" id="@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidation"></a>

```python
skip_credentials_validation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `skip_metadata_api_check`<sup>Optional</sup> <a name="skip_metadata_api_check" id="@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheck"></a>

```python
skip_metadata_api_check: str
```

- *Type:* str

---

##### `skip_region_validation`<sup>Optional</sup> <a name="skip_region_validation" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidation"></a>

```python
skip_region_validation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `skip_requesting_account_id`<sup>Optional</sup> <a name="skip_requesting_account_id" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountId"></a>

```python
skip_requesting_account_id: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `sts_region`<sup>Optional</sup> <a name="sts_region" id="@cdktn/provider-aws.provider.AwsProvider.property.stsRegion"></a>

```python
sts_region: str
```

- *Type:* str

---

##### `tag_policy_compliance`<sup>Optional</sup> <a name="tag_policy_compliance" id="@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyCompliance"></a>

```python
tag_policy_compliance: str
```

- *Type:* str

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-aws.provider.AwsProvider.property.token"></a>

```python
token: str
```

- *Type:* str

---

##### `token_bucket_rate_limiter_capacity`<sup>Optional</sup> <a name="token_bucket_rate_limiter_capacity" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacity"></a>

```python
token_bucket_rate_limiter_capacity: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

---

##### `use_dualstack_endpoint`<sup>Optional</sup> <a name="use_dualstack_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpoint"></a>

```python
use_dualstack_endpoint: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `use_fips_endpoint`<sup>Optional</sup> <a name="use_fips_endpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpoint"></a>

```python
use_fips_endpoint: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

---

##### `user_agent`<sup>Optional</sup> <a name="user_agent" id="@cdktn/provider-aws.provider.AwsProvider.property.userAgent"></a>

```python
user_agent: typing.List[str]
```

- *Type:* typing.List[str]

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tfResourceType">tfResourceType</a></code> | <code>str</code> | *No description.* |

---

##### `tfResourceType`<sup>Required</sup> <a name="tfResourceType" id="@cdktn/provider-aws.provider.AwsProvider.property.tfResourceType"></a>

```python
tfResourceType: str
```

- *Type:* str

---

## Structs <a name="Structs" id="Structs"></a>

### AwsProviderAssumeRole <a name="AwsProviderAssumeRole" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.Initializer"></a>

```python
from cdktn_provider_aws import provider

provider.AwsProviderAssumeRole(
  duration: str = None,
  external_id: str = None,
  policy: str = None,
  policy_arns: typing.List[str] = None,
  role_arn: str = None,
  session_name: str = None,
  source_identity: str = None,
  tags: typing.Mapping[str] = None,
  transitive_tag_keys: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.duration">duration</a></code> | <code>str</code> | The duration, between 15 minutes and 12 hours, of the role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.externalId">external_id</a></code> | <code>str</code> | A unique identifier that might be required when you assume a role in another account. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policy">policy</a></code> | <code>str</code> | IAM Policy JSON describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policyArns">policy_arns</a></code> | <code>typing.List[str]</code> | Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.roleArn">role_arn</a></code> | <code>str</code> | Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sessionName">session_name</a></code> | <code>str</code> | An identifier for the assumed role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sourceIdentity">source_identity</a></code> | <code>str</code> | Source identity specified by the principal assuming the role. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Assume role session tags. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.transitiveTagKeys">transitive_tag_keys</a></code> | <code>typing.List[str]</code> | Assume role session tag keys to pass to any subsequent sessions. |

---

##### `duration`<sup>Optional</sup> <a name="duration" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.duration"></a>

```python
duration: str
```

- *Type:* str

The duration, between 15 minutes and 12 hours, of the role session.

Valid time units are ns, us (or µs), ms, s, h, or m.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#duration | AwsProvider#duration}

---

##### `external_id`<sup>Optional</sup> <a name="external_id" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.externalId"></a>

```python
external_id: str
```

- *Type:* str

A unique identifier that might be required when you assume a role in another account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#external_id | AwsProvider#external_id}

---

##### `policy`<sup>Optional</sup> <a name="policy" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policy"></a>

```python
policy: str
```

- *Type:* str

IAM Policy JSON describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy | AwsProvider#policy}

---

##### `policy_arns`<sup>Optional</sup> <a name="policy_arns" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policyArns"></a>

```python
policy_arns: typing.List[str]
```

- *Type:* typing.List[str]

Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy_arns | AwsProvider#policy_arns}

---

##### `role_arn`<sup>Optional</sup> <a name="role_arn" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#role_arn | AwsProvider#role_arn}

---

##### `session_name`<sup>Optional</sup> <a name="session_name" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sessionName"></a>

```python
session_name: str
```

- *Type:* str

An identifier for the assumed role session.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#session_name | AwsProvider#session_name}

---

##### `source_identity`<sup>Optional</sup> <a name="source_identity" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sourceIdentity"></a>

```python
source_identity: str
```

- *Type:* str

Source identity specified by the principal assuming the role.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#source_identity | AwsProvider#source_identity}

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

Assume role session tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tags | AwsProvider#tags}

---

##### `transitive_tag_keys`<sup>Optional</sup> <a name="transitive_tag_keys" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.transitiveTagKeys"></a>

```python
transitive_tag_keys: typing.List[str]
```

- *Type:* typing.List[str]

Assume role session tag keys to pass to any subsequent sessions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transitive_tag_keys | AwsProvider#transitive_tag_keys}

---

### AwsProviderAssumeRoleWithWebIdentity <a name="AwsProviderAssumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.Initializer"></a>

```python
from cdktn_provider_aws import provider

provider.AwsProviderAssumeRoleWithWebIdentity(
  duration: str = None,
  policy: str = None,
  policy_arns: typing.List[str] = None,
  role_arn: str = None,
  session_name: str = None,
  web_identity_token: str = None,
  web_identity_token_file: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.duration">duration</a></code> | <code>str</code> | The duration, between 15 minutes and 12 hours, of the role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policy">policy</a></code> | <code>str</code> | IAM Policy JSON describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policyArns">policy_arns</a></code> | <code>typing.List[str]</code> | Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.roleArn">role_arn</a></code> | <code>str</code> | Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.sessionName">session_name</a></code> | <code>str</code> | An identifier for the assumed role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityToken">web_identity_token</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token \| AwsProvider#web_identity_token}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityTokenFile">web_identity_token_file</a></code> | <code>str</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token_file \| AwsProvider#web_identity_token_file}. |

---

##### `duration`<sup>Optional</sup> <a name="duration" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.duration"></a>

```python
duration: str
```

- *Type:* str

The duration, between 15 minutes and 12 hours, of the role session.

Valid time units are ns, us (or µs), ms, s, h, or m.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#duration | AwsProvider#duration}

---

##### `policy`<sup>Optional</sup> <a name="policy" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policy"></a>

```python
policy: str
```

- *Type:* str

IAM Policy JSON describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy | AwsProvider#policy}

---

##### `policy_arns`<sup>Optional</sup> <a name="policy_arns" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policyArns"></a>

```python
policy_arns: typing.List[str]
```

- *Type:* typing.List[str]

Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy_arns | AwsProvider#policy_arns}

---

##### `role_arn`<sup>Optional</sup> <a name="role_arn" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.roleArn"></a>

```python
role_arn: str
```

- *Type:* str

Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#role_arn | AwsProvider#role_arn}

---

##### `session_name`<sup>Optional</sup> <a name="session_name" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.sessionName"></a>

```python
session_name: str
```

- *Type:* str

An identifier for the assumed role session.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#session_name | AwsProvider#session_name}

---

##### `web_identity_token`<sup>Optional</sup> <a name="web_identity_token" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityToken"></a>

```python
web_identity_token: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token | AwsProvider#web_identity_token}.

---

##### `web_identity_token_file`<sup>Optional</sup> <a name="web_identity_token_file" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityTokenFile"></a>

```python
web_identity_token_file: str
```

- *Type:* str

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token_file | AwsProvider#web_identity_token_file}.

---

### AwsProviderConfig <a name="AwsProviderConfig" id="@cdktn/provider-aws.provider.AwsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderConfig.Initializer"></a>

```python
from cdktn_provider_aws import provider

provider.AwsProviderConfig(
  access_key: str = None,
  alias: str = None,
  allowed_account_ids: typing.List[str] = None,
  assume_role: IResolvable | typing.List[AwsProviderAssumeRole] = None,
  assume_role_with_web_identity: IResolvable | typing.List[AwsProviderAssumeRoleWithWebIdentity] = None,
  custom_ca_bundle: str = None,
  default_tags: IResolvable | typing.List[AwsProviderDefaultTags] = None,
  ec2_metadata_service_endpoint: str = None,
  ec2_metadata_service_endpoint_mode: str = None,
  endpoints: IResolvable | typing.List[AwsProviderEndpoints] = None,
  forbidden_account_ids: typing.List[str] = None,
  http_proxy: str = None,
  https_proxy: str = None,
  ignore_tags: IResolvable | typing.List[AwsProviderIgnoreTags] = None,
  insecure: bool | IResolvable = None,
  max_retries: typing.Union[int, float] = None,
  no_proxy: str = None,
  profile: str = None,
  region: str = None,
  retry_mode: str = None,
  s3_us_east1_regional_endpoint: str = None,
  s3_use_path_style: bool | IResolvable = None,
  secret_key: str = None,
  shared_config_files: typing.List[str] = None,
  shared_credentials_files: typing.List[str] = None,
  skip_credentials_validation: bool | IResolvable = None,
  skip_metadata_api_check: str = None,
  skip_region_validation: bool | IResolvable = None,
  skip_requesting_account_id: bool | IResolvable = None,
  sts_region: str = None,
  tag_policy_compliance: str = None,
  token: str = None,
  token_bucket_rate_limiter_capacity: typing.Union[int, float] = None,
  use_dualstack_endpoint: bool | IResolvable = None,
  use_fips_endpoint: bool | IResolvable = None,
  user_agent: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.accessKey">access_key</a></code> | <code>str</code> | The access key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.alias">alias</a></code> | <code>str</code> | Alias name. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.allowedAccountIds">allowed_account_ids</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#allowed_account_ids \| AwsProvider#allowed_account_ids}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRole">assume_role</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>]</code> | assume_role block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRoleWithWebIdentity">assume_role_with_web_identity</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>]</code> | assume_role_with_web_identity block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.customCaBundle">custom_ca_bundle</a></code> | <code>str</code> | File containing custom root and intermediate certificates. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.defaultTags">default_tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>]</code> | default_tags block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpoint">ec2_metadata_service_endpoint</a></code> | <code>str</code> | Address of the EC2 metadata service endpoint to use. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT` environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpointMode">ec2_metadata_service_endpoint_mode</a></code> | <code>str</code> | Protocol to use with EC2 metadata service endpoint.Valid values are `IPv4` and `IPv6`. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE` environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.endpoints">endpoints</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>]</code> | endpoints block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.forbiddenAccountIds">forbidden_account_ids</a></code> | <code>typing.List[str]</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#forbidden_account_ids \| AwsProvider#forbidden_account_ids}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.httpProxy">http_proxy</a></code> | <code>str</code> | URL of a proxy to use for HTTP requests when accessing the AWS API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.httpsProxy">https_proxy</a></code> | <code>str</code> | URL of a proxy to use for HTTPS requests when accessing the AWS API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ignoreTags">ignore_tags</a></code> | <code>cdktn.IResolvable \| typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>]</code> | ignore_tags block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.insecure">insecure</a></code> | <code>bool \| cdktn.IResolvable</code> | Explicitly allow the provider to perform "insecure" SSL requests. If omitted, default value is `false`. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.maxRetries">max_retries</a></code> | <code>typing.Union[int, float]</code> | The maximum number of times an AWS API request is being executed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.noProxy">no_proxy</a></code> | <code>str</code> | Comma-separated list of hosts that should not use HTTP or HTTPS proxies. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.profile">profile</a></code> | <code>str</code> | The profile for API operations. If not set, the default profile created with `aws configure` will be used. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.region">region</a></code> | <code>str</code> | The region where AWS operations will take place. Examples are us-east-1, us-west-2, etc. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.retryMode">retry_mode</a></code> | <code>str</code> | Specifies how retries are attempted. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsEast1RegionalEndpoint">s3_us_east1_regional_endpoint</a></code> | <code>str</code> | Specifies whether S3 API calls in the `us-east-1` region use the legacy global endpoint or a regional endpoint. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsePathStyle">s3_use_path_style</a></code> | <code>bool \| cdktn.IResolvable</code> | Set this to true to enable the request to use path-style addressing, i.e., https://s3.amazonaws.com/BUCKET/KEY. By default, the S3 client will use virtual hosted bucket addressing when possible (https://BUCKET.s3.amazonaws.com/KEY). Specific to the Amazon S3 service. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.secretKey">secret_key</a></code> | <code>str</code> | The secret key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedConfigFiles">shared_config_files</a></code> | <code>typing.List[str]</code> | List of paths to shared config files. If not set, defaults to [~/.aws/config]. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedCredentialsFiles">shared_credentials_files</a></code> | <code>typing.List[str]</code> | List of paths to shared credentials files. If not set, defaults to [~/.aws/credentials]. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipCredentialsValidation">skip_credentials_validation</a></code> | <code>bool \| cdktn.IResolvable</code> | Skip the credentials validation via STS API. Used for AWS API implementations that do not have STS available/implemented. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipMetadataApiCheck">skip_metadata_api_check</a></code> | <code>str</code> | Skip the AWS Metadata API check. Used for AWS API implementations that do not have a metadata api endpoint. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRegionValidation">skip_region_validation</a></code> | <code>bool \| cdktn.IResolvable</code> | Skip static validation of region name. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRequestingAccountId">skip_requesting_account_id</a></code> | <code>bool \| cdktn.IResolvable</code> | Skip requesting the account ID. Used for AWS API implementations that do not have IAM/STS API and/or metadata API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.stsRegion">sts_region</a></code> | <code>str</code> | The region where AWS STS operations will take place. Examples are us-east-1 and us-west-2. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.tagPolicyCompliance">tag_policy_compliance</a></code> | <code>str</code> | The severity with which to enforce organizational tagging policies on resources managed by this provider instance. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.token">token</a></code> | <code>str</code> | session token. A session token is only required if you are using temporary security credentials. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.tokenBucketRateLimiterCapacity">token_bucket_rate_limiter_capacity</a></code> | <code>typing.Union[int, float]</code> | The capacity of the AWS SDK's token bucket rate limiter. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.useDualstackEndpoint">use_dualstack_endpoint</a></code> | <code>bool \| cdktn.IResolvable</code> | Resolve an endpoint with DualStack capability. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.useFipsEndpoint">use_fips_endpoint</a></code> | <code>bool \| cdktn.IResolvable</code> | Resolve an endpoint with FIPS capability. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.userAgent">user_agent</a></code> | <code>typing.List[str]</code> | Product details to append to the User-Agent string sent in all AWS API calls. |

---

##### `access_key`<sup>Optional</sup> <a name="access_key" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.accessKey"></a>

```python
access_key: str
```

- *Type:* str

The access key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#access_key | AwsProvider#access_key}

---

##### `alias`<sup>Optional</sup> <a name="alias" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.alias"></a>

```python
alias: str
```

- *Type:* str

Alias name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#alias | AwsProvider#alias}

---

##### `allowed_account_ids`<sup>Optional</sup> <a name="allowed_account_ids" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.allowedAccountIds"></a>

```python
allowed_account_ids: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#allowed_account_ids | AwsProvider#allowed_account_ids}.

---

##### `assume_role`<sup>Optional</sup> <a name="assume_role" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRole"></a>

```python
assume_role: IResolvable | typing.List[AwsProviderAssumeRole]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole">AwsProviderAssumeRole</a>]

assume_role block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#assume_role | AwsProvider#assume_role}

---

##### `assume_role_with_web_identity`<sup>Optional</sup> <a name="assume_role_with_web_identity" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRoleWithWebIdentity"></a>

```python
assume_role_with_web_identity: IResolvable | typing.List[AwsProviderAssumeRoleWithWebIdentity]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity">AwsProviderAssumeRoleWithWebIdentity</a>]

assume_role_with_web_identity block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#assume_role_with_web_identity | AwsProvider#assume_role_with_web_identity}

---

##### `custom_ca_bundle`<sup>Optional</sup> <a name="custom_ca_bundle" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.customCaBundle"></a>

```python
custom_ca_bundle: str
```

- *Type:* str

File containing custom root and intermediate certificates.

Can also be configured using the `AWS_CA_BUNDLE` environment variable. (Setting `ca_bundle` in the shared config file is not supported.)

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#custom_ca_bundle | AwsProvider#custom_ca_bundle}

---

##### `default_tags`<sup>Optional</sup> <a name="default_tags" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.defaultTags"></a>

```python
default_tags: IResolvable | typing.List[AwsProviderDefaultTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags">AwsProviderDefaultTags</a>]

default_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#default_tags | AwsProvider#default_tags}

---

##### `ec2_metadata_service_endpoint`<sup>Optional</sup> <a name="ec2_metadata_service_endpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpoint"></a>

```python
ec2_metadata_service_endpoint: str
```

- *Type:* str

Address of the EC2 metadata service endpoint to use. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2_metadata_service_endpoint | AwsProvider#ec2_metadata_service_endpoint}

---

##### `ec2_metadata_service_endpoint_mode`<sup>Optional</sup> <a name="ec2_metadata_service_endpoint_mode" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpointMode"></a>

```python
ec2_metadata_service_endpoint_mode: str
```

- *Type:* str

Protocol to use with EC2 metadata service endpoint.Valid values are `IPv4` and `IPv6`. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2_metadata_service_endpoint_mode | AwsProvider#ec2_metadata_service_endpoint_mode}

---

##### `endpoints`<sup>Optional</sup> <a name="endpoints" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.endpoints"></a>

```python
endpoints: IResolvable | typing.List[AwsProviderEndpoints]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints">AwsProviderEndpoints</a>]

endpoints block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#endpoints | AwsProvider#endpoints}

---

##### `forbidden_account_ids`<sup>Optional</sup> <a name="forbidden_account_ids" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.forbiddenAccountIds"></a>

```python
forbidden_account_ids: typing.List[str]
```

- *Type:* typing.List[str]

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#forbidden_account_ids | AwsProvider#forbidden_account_ids}.

---

##### `http_proxy`<sup>Optional</sup> <a name="http_proxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.httpProxy"></a>

```python
http_proxy: str
```

- *Type:* str

URL of a proxy to use for HTTP requests when accessing the AWS API.

Can also be set using the `HTTP_PROXY` or `http_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#http_proxy | AwsProvider#http_proxy}

---

##### `https_proxy`<sup>Optional</sup> <a name="https_proxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.httpsProxy"></a>

```python
https_proxy: str
```

- *Type:* str

URL of a proxy to use for HTTPS requests when accessing the AWS API.

Can also be set using the `HTTPS_PROXY` or `https_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#https_proxy | AwsProvider#https_proxy}

---

##### `ignore_tags`<sup>Optional</sup> <a name="ignore_tags" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ignoreTags"></a>

```python
ignore_tags: IResolvable | typing.List[AwsProviderIgnoreTags]
```

- *Type:* cdktn.IResolvable | typing.List[<a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags">AwsProviderIgnoreTags</a>]

ignore_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ignore_tags | AwsProvider#ignore_tags}

---

##### `insecure`<sup>Optional</sup> <a name="insecure" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.insecure"></a>

```python
insecure: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Explicitly allow the provider to perform "insecure" SSL requests. If omitted, default value is `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#insecure | AwsProvider#insecure}

---

##### `max_retries`<sup>Optional</sup> <a name="max_retries" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.maxRetries"></a>

```python
max_retries: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The maximum number of times an AWS API request is being executed.

If the API request still fails, an error is
thrown.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#max_retries | AwsProvider#max_retries}

---

##### `no_proxy`<sup>Optional</sup> <a name="no_proxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.noProxy"></a>

```python
no_proxy: str
```

- *Type:* str

Comma-separated list of hosts that should not use HTTP or HTTPS proxies.

Can also be set using the `NO_PROXY` or `no_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#no_proxy | AwsProvider#no_proxy}

---

##### `profile`<sup>Optional</sup> <a name="profile" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.profile"></a>

```python
profile: str
```

- *Type:* str

The profile for API operations. If not set, the default profile created with `aws configure` will be used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#profile | AwsProvider#profile}

---

##### `region`<sup>Optional</sup> <a name="region" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.region"></a>

```python
region: str
```

- *Type:* str

The region where AWS operations will take place. Examples are us-east-1, us-west-2, etc.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#region | AwsProvider#region}

---

##### `retry_mode`<sup>Optional</sup> <a name="retry_mode" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.retryMode"></a>

```python
retry_mode: str
```

- *Type:* str

Specifies how retries are attempted.

Valid values are `standard` and `adaptive`. Can also be configured using the `AWS_RETRY_MODE` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#retry_mode | AwsProvider#retry_mode}

---

##### `s3_us_east1_regional_endpoint`<sup>Optional</sup> <a name="s3_us_east1_regional_endpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsEast1RegionalEndpoint"></a>

```python
s3_us_east1_regional_endpoint: str
```

- *Type:* str

Specifies whether S3 API calls in the `us-east-1` region use the legacy global endpoint or a regional endpoint.

Valid values are `legacy` or `regional`. Can also be configured using the `AWS_S3_US_EAST_1_REGIONAL_ENDPOINT` environment variable or the `s3_us_east_1_regional_endpoint` shared config file parameter

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3_us_east_1_regional_endpoint | AwsProvider#s3_us_east_1_regional_endpoint}

---

##### `s3_use_path_style`<sup>Optional</sup> <a name="s3_use_path_style" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsePathStyle"></a>

```python
s3_use_path_style: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Set this to true to enable the request to use path-style addressing, i.e., https://s3.amazonaws.com/BUCKET/KEY. By default, the S3 client will use virtual hosted bucket addressing when possible (https://BUCKET.s3.amazonaws.com/KEY). Specific to the Amazon S3 service.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3_use_path_style | AwsProvider#s3_use_path_style}

---

##### `secret_key`<sup>Optional</sup> <a name="secret_key" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.secretKey"></a>

```python
secret_key: str
```

- *Type:* str

The secret key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#secret_key | AwsProvider#secret_key}

---

##### `shared_config_files`<sup>Optional</sup> <a name="shared_config_files" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedConfigFiles"></a>

```python
shared_config_files: typing.List[str]
```

- *Type:* typing.List[str]

List of paths to shared config files. If not set, defaults to [~/.aws/config].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shared_config_files | AwsProvider#shared_config_files}

---

##### `shared_credentials_files`<sup>Optional</sup> <a name="shared_credentials_files" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedCredentialsFiles"></a>

```python
shared_credentials_files: typing.List[str]
```

- *Type:* typing.List[str]

List of paths to shared credentials files. If not set, defaults to [~/.aws/credentials].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shared_credentials_files | AwsProvider#shared_credentials_files}

---

##### `skip_credentials_validation`<sup>Optional</sup> <a name="skip_credentials_validation" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipCredentialsValidation"></a>

```python
skip_credentials_validation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Skip the credentials validation via STS API. Used for AWS API implementations that do not have STS available/implemented.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_credentials_validation | AwsProvider#skip_credentials_validation}

---

##### `skip_metadata_api_check`<sup>Optional</sup> <a name="skip_metadata_api_check" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipMetadataApiCheck"></a>

```python
skip_metadata_api_check: str
```

- *Type:* str

Skip the AWS Metadata API check. Used for AWS API implementations that do not have a metadata api endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_metadata_api_check | AwsProvider#skip_metadata_api_check}

---

##### `skip_region_validation`<sup>Optional</sup> <a name="skip_region_validation" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRegionValidation"></a>

```python
skip_region_validation: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Skip static validation of region name.

Used by users of alternative AWS-like APIs or users w/ access to regions that are not public (yet).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_region_validation | AwsProvider#skip_region_validation}

---

##### `skip_requesting_account_id`<sup>Optional</sup> <a name="skip_requesting_account_id" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRequestingAccountId"></a>

```python
skip_requesting_account_id: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Skip requesting the account ID. Used for AWS API implementations that do not have IAM/STS API and/or metadata API.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_requesting_account_id | AwsProvider#skip_requesting_account_id}

---

##### `sts_region`<sup>Optional</sup> <a name="sts_region" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.stsRegion"></a>

```python
sts_region: str
```

- *Type:* str

The region where AWS STS operations will take place. Examples are us-east-1 and us-west-2.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sts_region | AwsProvider#sts_region}

---

##### `tag_policy_compliance`<sup>Optional</sup> <a name="tag_policy_compliance" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.tagPolicyCompliance"></a>

```python
tag_policy_compliance: str
```

- *Type:* str

The severity with which to enforce organizational tagging policies on resources managed by this provider instance.

At this time this only includes compliance with required tag keys by resource type. Valid values are "error", "warning", and "disabled". When unset or "disabled", tag policy compliance will not be enforced by the provider. Can also be configured with the TF_AWS_TAG_POLICY_COMPLIANCE environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tag_policy_compliance | AwsProvider#tag_policy_compliance}

---

##### `token`<sup>Optional</sup> <a name="token" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.token"></a>

```python
token: str
```

- *Type:* str

session token. A session token is only required if you are using temporary security credentials.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#token | AwsProvider#token}

---

##### `token_bucket_rate_limiter_capacity`<sup>Optional</sup> <a name="token_bucket_rate_limiter_capacity" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.tokenBucketRateLimiterCapacity"></a>

```python
token_bucket_rate_limiter_capacity: typing.Union[int, float]
```

- *Type:* typing.Union[int, float]

The capacity of the AWS SDK's token bucket rate limiter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#token_bucket_rate_limiter_capacity | AwsProvider#token_bucket_rate_limiter_capacity}

---

##### `use_dualstack_endpoint`<sup>Optional</sup> <a name="use_dualstack_endpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.useDualstackEndpoint"></a>

```python
use_dualstack_endpoint: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Resolve an endpoint with DualStack capability.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#use_dualstack_endpoint | AwsProvider#use_dualstack_endpoint}

---

##### `use_fips_endpoint`<sup>Optional</sup> <a name="use_fips_endpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.useFipsEndpoint"></a>

```python
use_fips_endpoint: bool | IResolvable
```

- *Type:* bool | cdktn.IResolvable

Resolve an endpoint with FIPS capability.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#use_fips_endpoint | AwsProvider#use_fips_endpoint}

---

##### `user_agent`<sup>Optional</sup> <a name="user_agent" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.userAgent"></a>

```python
user_agent: typing.List[str]
```

- *Type:* typing.List[str]

Product details to append to the User-Agent string sent in all AWS API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#user_agent | AwsProvider#user_agent}

---

### AwsProviderDefaultTags <a name="AwsProviderDefaultTags" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags.Initializer"></a>

```python
from cdktn_provider_aws import provider

provider.AwsProviderDefaultTags(
  tags: typing.Mapping[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags.property.tags">tags</a></code> | <code>typing.Mapping[str]</code> | Resource tags to default across all resources. Can also be configured with environment variables like `TF_AWS_DEFAULT_TAGS_<tag_name>`. |

---

##### `tags`<sup>Optional</sup> <a name="tags" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags.property.tags"></a>

```python
tags: typing.Mapping[str]
```

- *Type:* typing.Mapping[str]

Resource tags to default across all resources. Can also be configured with environment variables like `TF_AWS_DEFAULT_TAGS_<tag_name>`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tags | AwsProvider#tags}

---

### AwsProviderEndpoints <a name="AwsProviderEndpoints" id="@cdktn/provider-aws.provider.AwsProviderEndpoints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.Initializer"></a>

```python
from cdktn_provider_aws import provider

provider.AwsProviderEndpoints(
  accessanalyzer: str = None,
  account: str = None,
  accountaccess: str = None,
  acm: str = None,
  acmpca: str = None,
  agentregistry: str = None,
  amg: str = None,
  amp: str = None,
  amplify: str = None,
  apigateway: str = None,
  apigatewayv2: str = None,
  appautoscaling: str = None,
  appconfig: str = None,
  appfabric: str = None,
  appflow: str = None,
  appintegrations: str = None,
  appintegrationsservice: str = None,
  applicationautoscaling: str = None,
  applicationinsights: str = None,
  applicationsignals: str = None,
  appmesh: str = None,
  appregistry: str = None,
  apprunner: str = None,
  appstream: str = None,
  appsync: str = None,
  arcregionswitch: str = None,
  arczonalshift: str = None,
  athena: str = None,
  auditmanager: str = None,
  autoscaling: str = None,
  autoscalingplans: str = None,
  backup: str = None,
  batch: str = None,
  bcmdataexports: str = None,
  beanstalk: str = None,
  bedrock: str = None,
  bedrockagent: str = None,
  bedrockagentcore: str = None,
  bedrockdataautomation: str = None,
  bedrockruntime: str = None,
  billing: str = None,
  budgets: str = None,
  ce: str = None,
  chatbot: str = None,
  chime: str = None,
  chimesdkmediapipelines: str = None,
  chimesdkvoice: str = None,
  cleanrooms: str = None,
  cloud9: str = None,
  cloudcontrol: str = None,
  cloudcontrolapi: str = None,
  cloudformation: str = None,
  cloudfront: str = None,
  cloudfrontkeyvaluestore: str = None,
  cloudhsm: str = None,
  cloudhsmv2: str = None,
  cloudsearch: str = None,
  cloudtrail: str = None,
  cloudwatch: str = None,
  cloudwatchevents: str = None,
  cloudwatchevidently: str = None,
  cloudwatchlog: str = None,
  cloudwatchlogs: str = None,
  cloudwatchobservabilityaccessmanager: str = None,
  cloudwatchomni: str = None,
  cloudwatchrum: str = None,
  codeartifact: str = None,
  codebuild: str = None,
  codecatalyst: str = None,
  codecommit: str = None,
  codeconnections: str = None,
  codedeploy: str = None,
  codeguruprofiler: str = None,
  codegurureviewer: str = None,
  codepipeline: str = None,
  codestarconnections: str = None,
  codestarnotifications: str = None,
  cognitoidentity: str = None,
  cognitoidentityprovider: str = None,
  cognitoidp: str = None,
  comprehend: str = None,
  computeoptimizer: str = None,
  config: str = None,
  configservice: str = None,
  connect: str = None,
  connectcases: str = None,
  continuum: str = None,
  controltower: str = None,
  costandusagereportservice: str = None,
  costexplorer: str = None,
  costoptimizationhub: str = None,
  cur: str = None,
  customerprofiles: str = None,
  databasemigration: str = None,
  databasemigrationservice: str = None,
  databrew: str = None,
  dataexchange: str = None,
  datapipeline: str = None,
  datasync: str = None,
  datazone: str = None,
  dax: str = None,
  deploy: str = None,
  detective: str = None,
  devicefarm: str = None,
  devopsagent: str = None,
  devopsguru: str = None,
  directconnect: str = None,
  directoryservice: str = None,
  directoryservicedata: str = None,
  dlm: str = None,
  dms: str = None,
  docdb: str = None,
  docdbelastic: str = None,
  drs: str = None,
  ds: str = None,
  dsql: str = None,
  dynamodb: str = None,
  ec2: str = None,
  ecr: str = None,
  ecrpublic: str = None,
  ecs: str = None,
  efs: str = None,
  eks: str = None,
  elasticache: str = None,
  elasticbeanstalk: str = None,
  elasticloadbalancing: str = None,
  elasticloadbalancingv2: str = None,
  elasticsearch: str = None,
  elasticsearchservice: str = None,
  elastictranscoder: str = None,
  elb: str = None,
  elbv2: str = None,
  emr: str = None,
  emrcontainers: str = None,
  emrserverless: str = None,
  es: str = None,
  eventbridge: str = None,
  eventbridgev2: str = None,
  events: str = None,
  evidently: str = None,
  evs: str = None,
  finspace: str = None,
  firehose: str = None,
  fis: str = None,
  fms: str = None,
  fsx: str = None,
  gamelift: str = None,
  glacier: str = None,
  globalaccelerator: str = None,
  glue: str = None,
  gluedatabrew: str = None,
  grafana: str = None,
  greengrass: str = None,
  groundstation: str = None,
  guardduty: str = None,
  healthlake: str = None,
  iam: str = None,
  identitystore: str = None,
  imagebuilder: str = None,
  inspector: str = None,
  inspector2: str = None,
  inspectorv2: str = None,
  interconnect: str = None,
  internetmonitor: str = None,
  invoicing: str = None,
  iot: str = None,
  ivs: str = None,
  ivschat: str = None,
  kafka: str = None,
  kafkaconnect: str = None,
  kendra: str = None,
  keyspaces: str = None,
  kinesis: str = None,
  kinesisanalytics: str = None,
  kinesisanalyticsv2: str = None,
  kinesisvideo: str = None,
  kms: str = None,
  lakeformation: str = None,
  lambda: str = None,
  lambdacore: str = None,
  lambdamicrovms: str = None,
  lambdaweb: str = None,
  launchwizard: str = None,
  lex: str = None,
  lexmodelbuilding: str = None,
  lexmodelbuildingservice: str = None,
  lexmodels: str = None,
  lexmodelsv2: str = None,
  lexv2_models: str = None,
  licensemanager: str = None,
  lightsail: str = None,
  location: str = None,
  locationservice: str = None,
  logs: str = None,
  m2: str = None,
  macie2: str = None,
  mailmanager: str = None,
  managedgrafana: str = None,
  mediaconnect: str = None,
  mediaconvert: str = None,
  medialive: str = None,
  mediapackage: str = None,
  mediapackagev2: str = None,
  mediapackagevod: str = None,
  mediastore: str = None,
  memorydb: str = None,
  mgn: str = None,
  mpa: str = None,
  mq: str = None,
  msk: str = None,
  mwaa: str = None,
  mwaaserverless: str = None,
  neptune: str = None,
  neptunegraph: str = None,
  networkfirewall: str = None,
  networkflowmonitor: str = None,
  networkmanager: str = None,
  networkmonitor: str = None,
  networksecuritymanager: str = None,
  notifications: str = None,
  notificationscontacts: str = None,
  oam: str = None,
  observabilityadmin: str = None,
  odb: str = None,
  opensearch: str = None,
  opensearchingestion: str = None,
  opensearchserverless: str = None,
  opensearchservice: str = None,
  organizations: str = None,
  osis: str = None,
  outposts: str = None,
  paymentcryptography: str = None,
  pcaconnectorad: str = None,
  pcs: str = None,
  pinpoint: str = None,
  pinpointsmsvoicev2: str = None,
  pipes: str = None,
  polly: str = None,
  pricing: str = None,
  pricingplanmanager: str = None,
  prometheus: str = None,
  prometheusservice: str = None,
  qbusiness: str = None,
  qldb: str = None,
  quicksight: str = None,
  ram: str = None,
  rbin: str = None,
  rds: str = None,
  rdsdata: str = None,
  rdsdataservice: str = None,
  recyclebin: str = None,
  redshift: str = None,
  redshiftdata: str = None,
  redshiftdataapiservice: str = None,
  redshiftserverless: str = None,
  rekognition: str = None,
  resiliencehub: str = None,
  resiliencehubv2: str = None,
  resourceexplorer2: str = None,
  resourcegroups: str = None,
  resourcegroupstagging: str = None,
  resourcegroupstaggingapi: str = None,
  rolesanywhere: str = None,
  route53: str = None,
  route53_domains: str = None,
  route53_profiles: str = None,
  route53_recoverycontrolconfig: str = None,
  route53_recoveryreadiness: str = None,
  route53_resolver: str = None,
  rum: str = None,
  s3: str = None,
  s3_api: str = None,
  s3_control: str = None,
  s3_files: str = None,
  s3_outposts: str = None,
  s3_tables: str = None,
  s3_vectors: str = None,
  sagemaker: str = None,
  savingsplans: str = None,
  scheduler: str = None,
  schemas: str = None,
  secretsmanager: str = None,
  securityhub: str = None,
  securityir: str = None,
  securitylake: str = None,
  serverlessapplicationrepository: str = None,
  serverlessapprepo: str = None,
  serverlessrepo: str = None,
  servicecatalog: str = None,
  servicecatalogappregistry: str = None,
  servicediscovery: str = None,
  servicequotas: str = None,
  ses: str = None,
  sesv2: str = None,
  sfn: str = None,
  shield: str = None,
  signer: str = None,
  sns: str = None,
  sqs: str = None,
  ssm: str = None,
  ssmcontacts: str = None,
  ssmincidents: str = None,
  ssmquicksetup: str = None,
  ssmsap: str = None,
  sso: str = None,
  ssoadmin: str = None,
  stepfunctions: str = None,
  storagegateway: str = None,
  sts: str = None,
  swf: str = None,
  synthetics: str = None,
  taxsettings: str = None,
  timestreaminfluxdb: str = None,
  timestreamquery: str = None,
  timestreamwrite: str = None,
  transcribe: str = None,
  transcribeservice: str = None,
  transfer: str = None,
  uxc: str = None,
  verifiedpermissions: str = None,
  vpclattice: str = None,
  waf: str = None,
  wafregional: str = None,
  wafv2: str = None,
  wellarchitected: str = None,
  workmail: str = None,
  workspaces: str = None,
  workspacesweb: str = None,
  xray: str = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accessanalyzer">accessanalyzer</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.account">account</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accountaccess">accountaccess</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acm">acm</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acmpca">acmpca</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.agentregistry">agentregistry</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amg">amg</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amp">amp</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amplify">amplify</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigateway">apigateway</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigatewayv2">apigatewayv2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appautoscaling">appautoscaling</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appconfig">appconfig</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appfabric">appfabric</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appflow">appflow</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrations">appintegrations</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrationsservice">appintegrationsservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationautoscaling">applicationautoscaling</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationinsights">applicationinsights</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationsignals">applicationsignals</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appmesh">appmesh</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appregistry">appregistry</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apprunner">apprunner</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appstream">appstream</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appsync">appsync</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arcregionswitch">arcregionswitch</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arczonalshift">arczonalshift</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.athena">athena</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.auditmanager">auditmanager</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscaling">autoscaling</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscalingplans">autoscalingplans</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.backup">backup</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.batch">batch</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bcmdataexports">bcmdataexports</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.beanstalk">beanstalk</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrock">bedrock</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagent">bedrockagent</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagentcore">bedrockagentcore</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockdataautomation">bedrockdataautomation</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockruntime">bedrockruntime</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.billing">billing</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.budgets">budgets</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ce">ce</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chatbot">chatbot</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chime">chime</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkmediapipelines">chimesdkmediapipelines</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkvoice">chimesdkvoice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cleanrooms">cleanrooms</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloud9">cloud9</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrol">cloudcontrol</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrolapi">cloudcontrolapi</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudformation">cloudformation</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfront">cloudfront</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfrontkeyvaluestore">cloudfrontkeyvaluestore</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsm">cloudhsm</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsmv2">cloudhsmv2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudsearch">cloudsearch</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudtrail">cloudtrail</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatch">cloudwatch</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevents">cloudwatchevents</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevidently">cloudwatchevidently</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlog">cloudwatchlog</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlogs">cloudwatchlogs</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchobservabilityaccessmanager">cloudwatchobservabilityaccessmanager</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchomni">cloudwatchomni</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchrum">cloudwatchrum</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeartifact">codeartifact</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codebuild">codebuild</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecatalyst">codecatalyst</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecommit">codecommit</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeconnections">codeconnections</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codedeploy">codedeploy</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeguruprofiler">codeguruprofiler</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codegurureviewer">codegurureviewer</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codepipeline">codepipeline</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarconnections">codestarconnections</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarnotifications">codestarnotifications</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentity">cognitoidentity</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentityprovider">cognitoidentityprovider</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidp">cognitoidp</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.comprehend">comprehend</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.computeoptimizer">computeoptimizer</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.config">config</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.configservice">configservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connect">connect</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connectcases">connectcases</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.continuum">continuum</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.controltower">controltower</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costandusagereportservice">costandusagereportservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costexplorer">costexplorer</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costoptimizationhub">costoptimizationhub</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cur">cur</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.customerprofiles">customerprofiles</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigration">databasemigration</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigrationservice">databasemigrationservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databrew">databrew</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dataexchange">dataexchange</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datapipeline">datapipeline</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datasync">datasync</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datazone">datazone</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dax">dax</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.deploy">deploy</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.detective">detective</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devicefarm">devicefarm</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsagent">devopsagent</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsguru">devopsguru</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directconnect">directconnect</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservice">directoryservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservicedata">directoryservicedata</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dlm">dlm</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dms">dms</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdb">docdb</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdbelastic">docdbelastic</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.drs">drs</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ds">ds</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dsql">dsql</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dynamodb">dynamodb</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ec2">ec2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecr">ecr</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecrpublic">ecrpublic</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecs">ecs</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.efs">efs</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eks">eks</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticache">elasticache</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticbeanstalk">elasticbeanstalk</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancing">elasticloadbalancing</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancingv2">elasticloadbalancingv2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearch">elasticsearch</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearchservice">elasticsearchservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elastictranscoder">elastictranscoder</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elb">elb</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elbv2">elbv2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emr">emr</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrcontainers">emrcontainers</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrserverless">emrserverless</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.es">es</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridge">eventbridge</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridgev2">eventbridgev2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.events">events</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evidently">evidently</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evs">evs</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.finspace">finspace</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.firehose">firehose</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fis">fis</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fms">fms</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fsx">fsx</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gamelift">gamelift</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glacier">glacier</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.globalaccelerator">globalaccelerator</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glue">glue</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gluedatabrew">gluedatabrew</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.grafana">grafana</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.greengrass">greengrass</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.groundstation">groundstation</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.guardduty">guardduty</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.healthlake">healthlake</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iam">iam</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.identitystore">identitystore</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.imagebuilder">imagebuilder</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector">inspector</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector2">inspector2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspectorv2">inspectorv2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.interconnect">interconnect</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.internetmonitor">internetmonitor</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.invoicing">invoicing</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iot">iot</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivs">ivs</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivschat">ivschat</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafka">kafka</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafkaconnect">kafkaconnect</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kendra">kendra</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.keyspaces">keyspaces</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesis">kinesis</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalytics">kinesisanalytics</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalyticsv2">kinesisanalyticsv2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisvideo">kinesisvideo</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kms">kms</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lakeformation">lakeformation</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambda">lambda</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdacore">lambdacore</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdamicrovms">lambdamicrovms</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdaweb">lambdaweb</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.launchwizard">launchwizard</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lex">lex</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuilding">lexmodelbuilding</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuildingservice">lexmodelbuildingservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodels">lexmodels</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelsv2">lexmodelsv2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexv2Models">lexv2_models</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.licensemanager">licensemanager</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lightsail">lightsail</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.location">location</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.locationservice">locationservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.logs">logs</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.m2">m2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.macie2">macie2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mailmanager">mailmanager</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.managedgrafana">managedgrafana</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconnect">mediaconnect</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconvert">mediaconvert</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.medialive">medialive</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackage">mediapackage</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagev2">mediapackagev2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagevod">mediapackagevod</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediastore">mediastore</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.memorydb">memorydb</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mgn">mgn</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mpa">mpa</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mq">mq</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.msk">msk</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaa">mwaa</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaaserverless">mwaaserverless</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptune">neptune</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptunegraph">neptunegraph</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkfirewall">networkfirewall</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkflowmonitor">networkflowmonitor</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmanager">networkmanager</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmonitor">networkmonitor</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networksecuritymanager">networksecuritymanager</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notifications">notifications</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notificationscontacts">notificationscontacts</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.oam">oam</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.observabilityadmin">observabilityadmin</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.odb">odb</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearch">opensearch</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchingestion">opensearchingestion</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchserverless">opensearchserverless</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchservice">opensearchservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.organizations">organizations</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.osis">osis</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.outposts">outposts</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.paymentcryptography">paymentcryptography</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcaconnectorad">pcaconnectorad</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcs">pcs</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpoint">pinpoint</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpointsmsvoicev2">pinpointsmsvoicev2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pipes">pipes</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.polly">polly</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricing">pricing</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricingplanmanager">pricingplanmanager</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheus">prometheus</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheusservice">prometheusservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qbusiness">qbusiness</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qldb">qldb</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.quicksight">quicksight</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ram">ram</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rbin">rbin</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rds">rds</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdata">rdsdata</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdataservice">rdsdataservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.recyclebin">recyclebin</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshift">redshift</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdata">redshiftdata</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdataapiservice">redshiftdataapiservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftserverless">redshiftserverless</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rekognition">rekognition</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehub">resiliencehub</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehubv2">resiliencehubv2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourceexplorer2">resourceexplorer2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroups">resourcegroups</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstagging">resourcegroupstagging</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstaggingapi">resourcegroupstaggingapi</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rolesanywhere">rolesanywhere</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53">route53</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Domains">route53_domains</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Profiles">route53_profiles</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoverycontrolconfig">route53_recoverycontrolconfig</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoveryreadiness">route53_recoveryreadiness</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Resolver">route53_resolver</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rum">rum</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3">s3</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Api">s3_api</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Control">s3_control</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Files">s3_files</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Outposts">s3_outposts</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Tables">s3_tables</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Vectors">s3_vectors</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sagemaker">sagemaker</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.savingsplans">savingsplans</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.scheduler">scheduler</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.schemas">schemas</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.secretsmanager">secretsmanager</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityhub">securityhub</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityir">securityir</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securitylake">securitylake</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapplicationrepository">serverlessapplicationrepository</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapprepo">serverlessapprepo</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessrepo">serverlessrepo</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalog">servicecatalog</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalogappregistry">servicecatalogappregistry</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicediscovery">servicediscovery</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicequotas">servicequotas</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ses">ses</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sesv2">sesv2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sfn">sfn</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.shield">shield</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.signer">signer</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sns">sns</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sqs">sqs</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssm">ssm</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmcontacts">ssmcontacts</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmincidents">ssmincidents</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmquicksetup">ssmquicksetup</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmsap">ssmsap</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sso">sso</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssoadmin">ssoadmin</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.stepfunctions">stepfunctions</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.storagegateway">storagegateway</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sts">sts</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.swf">swf</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.synthetics">synthetics</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.taxsettings">taxsettings</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreaminfluxdb">timestreaminfluxdb</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamquery">timestreamquery</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamwrite">timestreamwrite</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribe">transcribe</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribeservice">transcribeservice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transfer">transfer</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.uxc">uxc</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.verifiedpermissions">verifiedpermissions</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.vpclattice">vpclattice</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.waf">waf</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafregional">wafregional</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafv2">wafv2</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wellarchitected">wellarchitected</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workmail">workmail</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspaces">workspaces</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspacesweb">workspacesweb</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.xray">xray</a></code> | <code>str</code> | Use this to override the default service endpoint URL. |

---

##### `accessanalyzer`<sup>Optional</sup> <a name="accessanalyzer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accessanalyzer"></a>

```python
accessanalyzer: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#accessanalyzer | AwsProvider#accessanalyzer}

---

##### `account`<sup>Optional</sup> <a name="account" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.account"></a>

```python
account: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#account | AwsProvider#account}

---

##### `accountaccess`<sup>Optional</sup> <a name="accountaccess" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accountaccess"></a>

```python
accountaccess: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#accountaccess | AwsProvider#accountaccess}

---

##### `acm`<sup>Optional</sup> <a name="acm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acm"></a>

```python
acm: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#acm | AwsProvider#acm}

---

##### `acmpca`<sup>Optional</sup> <a name="acmpca" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acmpca"></a>

```python
acmpca: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#acmpca | AwsProvider#acmpca}

---

##### `agentregistry`<sup>Optional</sup> <a name="agentregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.agentregistry"></a>

```python
agentregistry: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#agentregistry | AwsProvider#agentregistry}

---

##### `amg`<sup>Optional</sup> <a name="amg" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amg"></a>

```python
amg: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amg | AwsProvider#amg}

---

##### `amp`<sup>Optional</sup> <a name="amp" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amp"></a>

```python
amp: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amp | AwsProvider#amp}

---

##### `amplify`<sup>Optional</sup> <a name="amplify" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amplify"></a>

```python
amplify: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amplify | AwsProvider#amplify}

---

##### `apigateway`<sup>Optional</sup> <a name="apigateway" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigateway"></a>

```python
apigateway: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apigateway | AwsProvider#apigateway}

---

##### `apigatewayv2`<sup>Optional</sup> <a name="apigatewayv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigatewayv2"></a>

```python
apigatewayv2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apigatewayv2 | AwsProvider#apigatewayv2}

---

##### `appautoscaling`<sup>Optional</sup> <a name="appautoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appautoscaling"></a>

```python
appautoscaling: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appautoscaling | AwsProvider#appautoscaling}

---

##### `appconfig`<sup>Optional</sup> <a name="appconfig" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appconfig"></a>

```python
appconfig: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appconfig | AwsProvider#appconfig}

---

##### `appfabric`<sup>Optional</sup> <a name="appfabric" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appfabric"></a>

```python
appfabric: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appfabric | AwsProvider#appfabric}

---

##### `appflow`<sup>Optional</sup> <a name="appflow" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appflow"></a>

```python
appflow: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appflow | AwsProvider#appflow}

---

##### `appintegrations`<sup>Optional</sup> <a name="appintegrations" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrations"></a>

```python
appintegrations: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appintegrations | AwsProvider#appintegrations}

---

##### `appintegrationsservice`<sup>Optional</sup> <a name="appintegrationsservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrationsservice"></a>

```python
appintegrationsservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appintegrationsservice | AwsProvider#appintegrationsservice}

---

##### `applicationautoscaling`<sup>Optional</sup> <a name="applicationautoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationautoscaling"></a>

```python
applicationautoscaling: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationautoscaling | AwsProvider#applicationautoscaling}

---

##### `applicationinsights`<sup>Optional</sup> <a name="applicationinsights" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationinsights"></a>

```python
applicationinsights: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationinsights | AwsProvider#applicationinsights}

---

##### `applicationsignals`<sup>Optional</sup> <a name="applicationsignals" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationsignals"></a>

```python
applicationsignals: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationsignals | AwsProvider#applicationsignals}

---

##### `appmesh`<sup>Optional</sup> <a name="appmesh" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appmesh"></a>

```python
appmesh: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appmesh | AwsProvider#appmesh}

---

##### `appregistry`<sup>Optional</sup> <a name="appregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appregistry"></a>

```python
appregistry: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appregistry | AwsProvider#appregistry}

---

##### `apprunner`<sup>Optional</sup> <a name="apprunner" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apprunner"></a>

```python
apprunner: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apprunner | AwsProvider#apprunner}

---

##### `appstream`<sup>Optional</sup> <a name="appstream" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appstream"></a>

```python
appstream: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appstream | AwsProvider#appstream}

---

##### `appsync`<sup>Optional</sup> <a name="appsync" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appsync"></a>

```python
appsync: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appsync | AwsProvider#appsync}

---

##### `arcregionswitch`<sup>Optional</sup> <a name="arcregionswitch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arcregionswitch"></a>

```python
arcregionswitch: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#arcregionswitch | AwsProvider#arcregionswitch}

---

##### `arczonalshift`<sup>Optional</sup> <a name="arczonalshift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arczonalshift"></a>

```python
arczonalshift: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#arczonalshift | AwsProvider#arczonalshift}

---

##### `athena`<sup>Optional</sup> <a name="athena" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.athena"></a>

```python
athena: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#athena | AwsProvider#athena}

---

##### `auditmanager`<sup>Optional</sup> <a name="auditmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.auditmanager"></a>

```python
auditmanager: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#auditmanager | AwsProvider#auditmanager}

---

##### `autoscaling`<sup>Optional</sup> <a name="autoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscaling"></a>

```python
autoscaling: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#autoscaling | AwsProvider#autoscaling}

---

##### `autoscalingplans`<sup>Optional</sup> <a name="autoscalingplans" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscalingplans"></a>

```python
autoscalingplans: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#autoscalingplans | AwsProvider#autoscalingplans}

---

##### `backup`<sup>Optional</sup> <a name="backup" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.backup"></a>

```python
backup: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#backup | AwsProvider#backup}

---

##### `batch`<sup>Optional</sup> <a name="batch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.batch"></a>

```python
batch: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#batch | AwsProvider#batch}

---

##### `bcmdataexports`<sup>Optional</sup> <a name="bcmdataexports" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bcmdataexports"></a>

```python
bcmdataexports: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bcmdataexports | AwsProvider#bcmdataexports}

---

##### `beanstalk`<sup>Optional</sup> <a name="beanstalk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.beanstalk"></a>

```python
beanstalk: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#beanstalk | AwsProvider#beanstalk}

---

##### `bedrock`<sup>Optional</sup> <a name="bedrock" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrock"></a>

```python
bedrock: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrock | AwsProvider#bedrock}

---

##### `bedrockagent`<sup>Optional</sup> <a name="bedrockagent" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagent"></a>

```python
bedrockagent: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockagent | AwsProvider#bedrockagent}

---

##### `bedrockagentcore`<sup>Optional</sup> <a name="bedrockagentcore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagentcore"></a>

```python
bedrockagentcore: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockagentcore | AwsProvider#bedrockagentcore}

---

##### `bedrockdataautomation`<sup>Optional</sup> <a name="bedrockdataautomation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockdataautomation"></a>

```python
bedrockdataautomation: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockdataautomation | AwsProvider#bedrockdataautomation}

---

##### `bedrockruntime`<sup>Optional</sup> <a name="bedrockruntime" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockruntime"></a>

```python
bedrockruntime: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockruntime | AwsProvider#bedrockruntime}

---

##### `billing`<sup>Optional</sup> <a name="billing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.billing"></a>

```python
billing: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#billing | AwsProvider#billing}

---

##### `budgets`<sup>Optional</sup> <a name="budgets" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.budgets"></a>

```python
budgets: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#budgets | AwsProvider#budgets}

---

##### `ce`<sup>Optional</sup> <a name="ce" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ce"></a>

```python
ce: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ce | AwsProvider#ce}

---

##### `chatbot`<sup>Optional</sup> <a name="chatbot" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chatbot"></a>

```python
chatbot: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chatbot | AwsProvider#chatbot}

---

##### `chime`<sup>Optional</sup> <a name="chime" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chime"></a>

```python
chime: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chime | AwsProvider#chime}

---

##### `chimesdkmediapipelines`<sup>Optional</sup> <a name="chimesdkmediapipelines" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkmediapipelines"></a>

```python
chimesdkmediapipelines: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chimesdkmediapipelines | AwsProvider#chimesdkmediapipelines}

---

##### `chimesdkvoice`<sup>Optional</sup> <a name="chimesdkvoice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkvoice"></a>

```python
chimesdkvoice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chimesdkvoice | AwsProvider#chimesdkvoice}

---

##### `cleanrooms`<sup>Optional</sup> <a name="cleanrooms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cleanrooms"></a>

```python
cleanrooms: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cleanrooms | AwsProvider#cleanrooms}

---

##### `cloud9`<sup>Optional</sup> <a name="cloud9" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloud9"></a>

```python
cloud9: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloud9 | AwsProvider#cloud9}

---

##### `cloudcontrol`<sup>Optional</sup> <a name="cloudcontrol" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrol"></a>

```python
cloudcontrol: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudcontrol | AwsProvider#cloudcontrol}

---

##### `cloudcontrolapi`<sup>Optional</sup> <a name="cloudcontrolapi" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrolapi"></a>

```python
cloudcontrolapi: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudcontrolapi | AwsProvider#cloudcontrolapi}

---

##### `cloudformation`<sup>Optional</sup> <a name="cloudformation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudformation"></a>

```python
cloudformation: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudformation | AwsProvider#cloudformation}

---

##### `cloudfront`<sup>Optional</sup> <a name="cloudfront" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfront"></a>

```python
cloudfront: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudfront | AwsProvider#cloudfront}

---

##### `cloudfrontkeyvaluestore`<sup>Optional</sup> <a name="cloudfrontkeyvaluestore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfrontkeyvaluestore"></a>

```python
cloudfrontkeyvaluestore: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudfrontkeyvaluestore | AwsProvider#cloudfrontkeyvaluestore}

---

##### `cloudhsm`<sup>Optional</sup> <a name="cloudhsm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsm"></a>

```python
cloudhsm: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudhsm | AwsProvider#cloudhsm}

---

##### `cloudhsmv2`<sup>Optional</sup> <a name="cloudhsmv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsmv2"></a>

```python
cloudhsmv2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudhsmv2 | AwsProvider#cloudhsmv2}

---

##### `cloudsearch`<sup>Optional</sup> <a name="cloudsearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudsearch"></a>

```python
cloudsearch: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudsearch | AwsProvider#cloudsearch}

---

##### `cloudtrail`<sup>Optional</sup> <a name="cloudtrail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudtrail"></a>

```python
cloudtrail: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudtrail | AwsProvider#cloudtrail}

---

##### `cloudwatch`<sup>Optional</sup> <a name="cloudwatch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatch"></a>

```python
cloudwatch: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatch | AwsProvider#cloudwatch}

---

##### `cloudwatchevents`<sup>Optional</sup> <a name="cloudwatchevents" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevents"></a>

```python
cloudwatchevents: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchevents | AwsProvider#cloudwatchevents}

---

##### `cloudwatchevidently`<sup>Optional</sup> <a name="cloudwatchevidently" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevidently"></a>

```python
cloudwatchevidently: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchevidently | AwsProvider#cloudwatchevidently}

---

##### `cloudwatchlog`<sup>Optional</sup> <a name="cloudwatchlog" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlog"></a>

```python
cloudwatchlog: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchlog | AwsProvider#cloudwatchlog}

---

##### `cloudwatchlogs`<sup>Optional</sup> <a name="cloudwatchlogs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlogs"></a>

```python
cloudwatchlogs: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchlogs | AwsProvider#cloudwatchlogs}

---

##### `cloudwatchobservabilityaccessmanager`<sup>Optional</sup> <a name="cloudwatchobservabilityaccessmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchobservabilityaccessmanager"></a>

```python
cloudwatchobservabilityaccessmanager: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchobservabilityaccessmanager | AwsProvider#cloudwatchobservabilityaccessmanager}

---

##### `cloudwatchomni`<sup>Optional</sup> <a name="cloudwatchomni" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchomni"></a>

```python
cloudwatchomni: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchomni | AwsProvider#cloudwatchomni}

---

##### `cloudwatchrum`<sup>Optional</sup> <a name="cloudwatchrum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchrum"></a>

```python
cloudwatchrum: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchrum | AwsProvider#cloudwatchrum}

---

##### `codeartifact`<sup>Optional</sup> <a name="codeartifact" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeartifact"></a>

```python
codeartifact: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeartifact | AwsProvider#codeartifact}

---

##### `codebuild`<sup>Optional</sup> <a name="codebuild" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codebuild"></a>

```python
codebuild: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codebuild | AwsProvider#codebuild}

---

##### `codecatalyst`<sup>Optional</sup> <a name="codecatalyst" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecatalyst"></a>

```python
codecatalyst: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codecatalyst | AwsProvider#codecatalyst}

---

##### `codecommit`<sup>Optional</sup> <a name="codecommit" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecommit"></a>

```python
codecommit: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codecommit | AwsProvider#codecommit}

---

##### `codeconnections`<sup>Optional</sup> <a name="codeconnections" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeconnections"></a>

```python
codeconnections: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeconnections | AwsProvider#codeconnections}

---

##### `codedeploy`<sup>Optional</sup> <a name="codedeploy" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codedeploy"></a>

```python
codedeploy: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codedeploy | AwsProvider#codedeploy}

---

##### `codeguruprofiler`<sup>Optional</sup> <a name="codeguruprofiler" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeguruprofiler"></a>

```python
codeguruprofiler: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeguruprofiler | AwsProvider#codeguruprofiler}

---

##### `codegurureviewer`<sup>Optional</sup> <a name="codegurureviewer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codegurureviewer"></a>

```python
codegurureviewer: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codegurureviewer | AwsProvider#codegurureviewer}

---

##### `codepipeline`<sup>Optional</sup> <a name="codepipeline" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codepipeline"></a>

```python
codepipeline: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codepipeline | AwsProvider#codepipeline}

---

##### `codestarconnections`<sup>Optional</sup> <a name="codestarconnections" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarconnections"></a>

```python
codestarconnections: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codestarconnections | AwsProvider#codestarconnections}

---

##### `codestarnotifications`<sup>Optional</sup> <a name="codestarnotifications" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarnotifications"></a>

```python
codestarnotifications: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codestarnotifications | AwsProvider#codestarnotifications}

---

##### `cognitoidentity`<sup>Optional</sup> <a name="cognitoidentity" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentity"></a>

```python
cognitoidentity: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidentity | AwsProvider#cognitoidentity}

---

##### `cognitoidentityprovider`<sup>Optional</sup> <a name="cognitoidentityprovider" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentityprovider"></a>

```python
cognitoidentityprovider: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidentityprovider | AwsProvider#cognitoidentityprovider}

---

##### `cognitoidp`<sup>Optional</sup> <a name="cognitoidp" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidp"></a>

```python
cognitoidp: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidp | AwsProvider#cognitoidp}

---

##### `comprehend`<sup>Optional</sup> <a name="comprehend" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.comprehend"></a>

```python
comprehend: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#comprehend | AwsProvider#comprehend}

---

##### `computeoptimizer`<sup>Optional</sup> <a name="computeoptimizer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.computeoptimizer"></a>

```python
computeoptimizer: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#computeoptimizer | AwsProvider#computeoptimizer}

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.config"></a>

```python
config: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#config | AwsProvider#config}

---

##### `configservice`<sup>Optional</sup> <a name="configservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.configservice"></a>

```python
configservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#configservice | AwsProvider#configservice}

---

##### `connect`<sup>Optional</sup> <a name="connect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connect"></a>

```python
connect: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#connect | AwsProvider#connect}

---

##### `connectcases`<sup>Optional</sup> <a name="connectcases" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connectcases"></a>

```python
connectcases: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#connectcases | AwsProvider#connectcases}

---

##### `continuum`<sup>Optional</sup> <a name="continuum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.continuum"></a>

```python
continuum: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#continuum | AwsProvider#continuum}

---

##### `controltower`<sup>Optional</sup> <a name="controltower" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.controltower"></a>

```python
controltower: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#controltower | AwsProvider#controltower}

---

##### `costandusagereportservice`<sup>Optional</sup> <a name="costandusagereportservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costandusagereportservice"></a>

```python
costandusagereportservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costandusagereportservice | AwsProvider#costandusagereportservice}

---

##### `costexplorer`<sup>Optional</sup> <a name="costexplorer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costexplorer"></a>

```python
costexplorer: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costexplorer | AwsProvider#costexplorer}

---

##### `costoptimizationhub`<sup>Optional</sup> <a name="costoptimizationhub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costoptimizationhub"></a>

```python
costoptimizationhub: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costoptimizationhub | AwsProvider#costoptimizationhub}

---

##### `cur`<sup>Optional</sup> <a name="cur" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cur"></a>

```python
cur: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cur | AwsProvider#cur}

---

##### `customerprofiles`<sup>Optional</sup> <a name="customerprofiles" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.customerprofiles"></a>

```python
customerprofiles: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#customerprofiles | AwsProvider#customerprofiles}

---

##### `databasemigration`<sup>Optional</sup> <a name="databasemigration" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigration"></a>

```python
databasemigration: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databasemigration | AwsProvider#databasemigration}

---

##### `databasemigrationservice`<sup>Optional</sup> <a name="databasemigrationservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigrationservice"></a>

```python
databasemigrationservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databasemigrationservice | AwsProvider#databasemigrationservice}

---

##### `databrew`<sup>Optional</sup> <a name="databrew" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databrew"></a>

```python
databrew: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databrew | AwsProvider#databrew}

---

##### `dataexchange`<sup>Optional</sup> <a name="dataexchange" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dataexchange"></a>

```python
dataexchange: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dataexchange | AwsProvider#dataexchange}

---

##### `datapipeline`<sup>Optional</sup> <a name="datapipeline" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datapipeline"></a>

```python
datapipeline: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datapipeline | AwsProvider#datapipeline}

---

##### `datasync`<sup>Optional</sup> <a name="datasync" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datasync"></a>

```python
datasync: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datasync | AwsProvider#datasync}

---

##### `datazone`<sup>Optional</sup> <a name="datazone" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datazone"></a>

```python
datazone: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datazone | AwsProvider#datazone}

---

##### `dax`<sup>Optional</sup> <a name="dax" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dax"></a>

```python
dax: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dax | AwsProvider#dax}

---

##### `deploy`<sup>Optional</sup> <a name="deploy" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.deploy"></a>

```python
deploy: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#deploy | AwsProvider#deploy}

---

##### `detective`<sup>Optional</sup> <a name="detective" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.detective"></a>

```python
detective: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#detective | AwsProvider#detective}

---

##### `devicefarm`<sup>Optional</sup> <a name="devicefarm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devicefarm"></a>

```python
devicefarm: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devicefarm | AwsProvider#devicefarm}

---

##### `devopsagent`<sup>Optional</sup> <a name="devopsagent" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsagent"></a>

```python
devopsagent: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devopsagent | AwsProvider#devopsagent}

---

##### `devopsguru`<sup>Optional</sup> <a name="devopsguru" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsguru"></a>

```python
devopsguru: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devopsguru | AwsProvider#devopsguru}

---

##### `directconnect`<sup>Optional</sup> <a name="directconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directconnect"></a>

```python
directconnect: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directconnect | AwsProvider#directconnect}

---

##### `directoryservice`<sup>Optional</sup> <a name="directoryservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservice"></a>

```python
directoryservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directoryservice | AwsProvider#directoryservice}

---

##### `directoryservicedata`<sup>Optional</sup> <a name="directoryservicedata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservicedata"></a>

```python
directoryservicedata: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directoryservicedata | AwsProvider#directoryservicedata}

---

##### `dlm`<sup>Optional</sup> <a name="dlm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dlm"></a>

```python
dlm: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dlm | AwsProvider#dlm}

---

##### `dms`<sup>Optional</sup> <a name="dms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dms"></a>

```python
dms: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dms | AwsProvider#dms}

---

##### `docdb`<sup>Optional</sup> <a name="docdb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdb"></a>

```python
docdb: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#docdb | AwsProvider#docdb}

---

##### `docdbelastic`<sup>Optional</sup> <a name="docdbelastic" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdbelastic"></a>

```python
docdbelastic: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#docdbelastic | AwsProvider#docdbelastic}

---

##### `drs`<sup>Optional</sup> <a name="drs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.drs"></a>

```python
drs: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#drs | AwsProvider#drs}

---

##### `ds`<sup>Optional</sup> <a name="ds" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ds"></a>

```python
ds: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ds | AwsProvider#ds}

---

##### `dsql`<sup>Optional</sup> <a name="dsql" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dsql"></a>

```python
dsql: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dsql | AwsProvider#dsql}

---

##### `dynamodb`<sup>Optional</sup> <a name="dynamodb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dynamodb"></a>

```python
dynamodb: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dynamodb | AwsProvider#dynamodb}

---

##### `ec2`<sup>Optional</sup> <a name="ec2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ec2"></a>

```python
ec2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2 | AwsProvider#ec2}

---

##### `ecr`<sup>Optional</sup> <a name="ecr" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecr"></a>

```python
ecr: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecr | AwsProvider#ecr}

---

##### `ecrpublic`<sup>Optional</sup> <a name="ecrpublic" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecrpublic"></a>

```python
ecrpublic: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecrpublic | AwsProvider#ecrpublic}

---

##### `ecs`<sup>Optional</sup> <a name="ecs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecs"></a>

```python
ecs: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecs | AwsProvider#ecs}

---

##### `efs`<sup>Optional</sup> <a name="efs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.efs"></a>

```python
efs: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#efs | AwsProvider#efs}

---

##### `eks`<sup>Optional</sup> <a name="eks" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eks"></a>

```python
eks: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eks | AwsProvider#eks}

---

##### `elasticache`<sup>Optional</sup> <a name="elasticache" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticache"></a>

```python
elasticache: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticache | AwsProvider#elasticache}

---

##### `elasticbeanstalk`<sup>Optional</sup> <a name="elasticbeanstalk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticbeanstalk"></a>

```python
elasticbeanstalk: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticbeanstalk | AwsProvider#elasticbeanstalk}

---

##### `elasticloadbalancing`<sup>Optional</sup> <a name="elasticloadbalancing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancing"></a>

```python
elasticloadbalancing: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticloadbalancing | AwsProvider#elasticloadbalancing}

---

##### `elasticloadbalancingv2`<sup>Optional</sup> <a name="elasticloadbalancingv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancingv2"></a>

```python
elasticloadbalancingv2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticloadbalancingv2 | AwsProvider#elasticloadbalancingv2}

---

##### `elasticsearch`<sup>Optional</sup> <a name="elasticsearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearch"></a>

```python
elasticsearch: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticsearch | AwsProvider#elasticsearch}

---

##### `elasticsearchservice`<sup>Optional</sup> <a name="elasticsearchservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearchservice"></a>

```python
elasticsearchservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticsearchservice | AwsProvider#elasticsearchservice}

---

##### `elastictranscoder`<sup>Optional</sup> <a name="elastictranscoder" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elastictranscoder"></a>

```python
elastictranscoder: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elastictranscoder | AwsProvider#elastictranscoder}

---

##### `elb`<sup>Optional</sup> <a name="elb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elb"></a>

```python
elb: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elb | AwsProvider#elb}

---

##### `elbv2`<sup>Optional</sup> <a name="elbv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elbv2"></a>

```python
elbv2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elbv2 | AwsProvider#elbv2}

---

##### `emr`<sup>Optional</sup> <a name="emr" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emr"></a>

```python
emr: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emr | AwsProvider#emr}

---

##### `emrcontainers`<sup>Optional</sup> <a name="emrcontainers" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrcontainers"></a>

```python
emrcontainers: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emrcontainers | AwsProvider#emrcontainers}

---

##### `emrserverless`<sup>Optional</sup> <a name="emrserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrserverless"></a>

```python
emrserverless: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emrserverless | AwsProvider#emrserverless}

---

##### `es`<sup>Optional</sup> <a name="es" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.es"></a>

```python
es: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#es | AwsProvider#es}

---

##### `eventbridge`<sup>Optional</sup> <a name="eventbridge" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridge"></a>

```python
eventbridge: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eventbridge | AwsProvider#eventbridge}

---

##### `eventbridgev2`<sup>Optional</sup> <a name="eventbridgev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridgev2"></a>

```python
eventbridgev2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eventbridgev2 | AwsProvider#eventbridgev2}

---

##### `events`<sup>Optional</sup> <a name="events" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.events"></a>

```python
events: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#events | AwsProvider#events}

---

##### `evidently`<sup>Optional</sup> <a name="evidently" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evidently"></a>

```python
evidently: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#evidently | AwsProvider#evidently}

---

##### `evs`<sup>Optional</sup> <a name="evs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evs"></a>

```python
evs: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#evs | AwsProvider#evs}

---

##### `finspace`<sup>Optional</sup> <a name="finspace" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.finspace"></a>

```python
finspace: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#finspace | AwsProvider#finspace}

---

##### `firehose`<sup>Optional</sup> <a name="firehose" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.firehose"></a>

```python
firehose: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#firehose | AwsProvider#firehose}

---

##### `fis`<sup>Optional</sup> <a name="fis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fis"></a>

```python
fis: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fis | AwsProvider#fis}

---

##### `fms`<sup>Optional</sup> <a name="fms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fms"></a>

```python
fms: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fms | AwsProvider#fms}

---

##### `fsx`<sup>Optional</sup> <a name="fsx" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fsx"></a>

```python
fsx: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fsx | AwsProvider#fsx}

---

##### `gamelift`<sup>Optional</sup> <a name="gamelift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gamelift"></a>

```python
gamelift: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#gamelift | AwsProvider#gamelift}

---

##### `glacier`<sup>Optional</sup> <a name="glacier" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glacier"></a>

```python
glacier: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#glacier | AwsProvider#glacier}

---

##### `globalaccelerator`<sup>Optional</sup> <a name="globalaccelerator" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.globalaccelerator"></a>

```python
globalaccelerator: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#globalaccelerator | AwsProvider#globalaccelerator}

---

##### `glue`<sup>Optional</sup> <a name="glue" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glue"></a>

```python
glue: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#glue | AwsProvider#glue}

---

##### `gluedatabrew`<sup>Optional</sup> <a name="gluedatabrew" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gluedatabrew"></a>

```python
gluedatabrew: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#gluedatabrew | AwsProvider#gluedatabrew}

---

##### `grafana`<sup>Optional</sup> <a name="grafana" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.grafana"></a>

```python
grafana: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#grafana | AwsProvider#grafana}

---

##### `greengrass`<sup>Optional</sup> <a name="greengrass" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.greengrass"></a>

```python
greengrass: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#greengrass | AwsProvider#greengrass}

---

##### `groundstation`<sup>Optional</sup> <a name="groundstation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.groundstation"></a>

```python
groundstation: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#groundstation | AwsProvider#groundstation}

---

##### `guardduty`<sup>Optional</sup> <a name="guardduty" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.guardduty"></a>

```python
guardduty: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#guardduty | AwsProvider#guardduty}

---

##### `healthlake`<sup>Optional</sup> <a name="healthlake" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.healthlake"></a>

```python
healthlake: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#healthlake | AwsProvider#healthlake}

---

##### `iam`<sup>Optional</sup> <a name="iam" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iam"></a>

```python
iam: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#iam | AwsProvider#iam}

---

##### `identitystore`<sup>Optional</sup> <a name="identitystore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.identitystore"></a>

```python
identitystore: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#identitystore | AwsProvider#identitystore}

---

##### `imagebuilder`<sup>Optional</sup> <a name="imagebuilder" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.imagebuilder"></a>

```python
imagebuilder: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#imagebuilder | AwsProvider#imagebuilder}

---

##### `inspector`<sup>Optional</sup> <a name="inspector" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector"></a>

```python
inspector: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspector | AwsProvider#inspector}

---

##### `inspector2`<sup>Optional</sup> <a name="inspector2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector2"></a>

```python
inspector2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspector2 | AwsProvider#inspector2}

---

##### `inspectorv2`<sup>Optional</sup> <a name="inspectorv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspectorv2"></a>

```python
inspectorv2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspectorv2 | AwsProvider#inspectorv2}

---

##### `interconnect`<sup>Optional</sup> <a name="interconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.interconnect"></a>

```python
interconnect: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#interconnect | AwsProvider#interconnect}

---

##### `internetmonitor`<sup>Optional</sup> <a name="internetmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.internetmonitor"></a>

```python
internetmonitor: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#internetmonitor | AwsProvider#internetmonitor}

---

##### `invoicing`<sup>Optional</sup> <a name="invoicing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.invoicing"></a>

```python
invoicing: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#invoicing | AwsProvider#invoicing}

---

##### `iot`<sup>Optional</sup> <a name="iot" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iot"></a>

```python
iot: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#iot | AwsProvider#iot}

---

##### `ivs`<sup>Optional</sup> <a name="ivs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivs"></a>

```python
ivs: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ivs | AwsProvider#ivs}

---

##### `ivschat`<sup>Optional</sup> <a name="ivschat" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivschat"></a>

```python
ivschat: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ivschat | AwsProvider#ivschat}

---

##### `kafka`<sup>Optional</sup> <a name="kafka" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafka"></a>

```python
kafka: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kafka | AwsProvider#kafka}

---

##### `kafkaconnect`<sup>Optional</sup> <a name="kafkaconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafkaconnect"></a>

```python
kafkaconnect: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kafkaconnect | AwsProvider#kafkaconnect}

---

##### `kendra`<sup>Optional</sup> <a name="kendra" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kendra"></a>

```python
kendra: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kendra | AwsProvider#kendra}

---

##### `keyspaces`<sup>Optional</sup> <a name="keyspaces" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.keyspaces"></a>

```python
keyspaces: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#keyspaces | AwsProvider#keyspaces}

---

##### `kinesis`<sup>Optional</sup> <a name="kinesis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesis"></a>

```python
kinesis: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesis | AwsProvider#kinesis}

---

##### `kinesisanalytics`<sup>Optional</sup> <a name="kinesisanalytics" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalytics"></a>

```python
kinesisanalytics: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisanalytics | AwsProvider#kinesisanalytics}

---

##### `kinesisanalyticsv2`<sup>Optional</sup> <a name="kinesisanalyticsv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalyticsv2"></a>

```python
kinesisanalyticsv2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisanalyticsv2 | AwsProvider#kinesisanalyticsv2}

---

##### `kinesisvideo`<sup>Optional</sup> <a name="kinesisvideo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisvideo"></a>

```python
kinesisvideo: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisvideo | AwsProvider#kinesisvideo}

---

##### `kms`<sup>Optional</sup> <a name="kms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kms"></a>

```python
kms: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kms | AwsProvider#kms}

---

##### `lakeformation`<sup>Optional</sup> <a name="lakeformation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lakeformation"></a>

```python
lakeformation: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lakeformation | AwsProvider#lakeformation}

---

##### `lambda`<sup>Optional</sup> <a name="lambda" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambda"></a>

```python
lambda: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambda | AwsProvider#lambda}

---

##### `lambdacore`<sup>Optional</sup> <a name="lambdacore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdacore"></a>

```python
lambdacore: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdacore | AwsProvider#lambdacore}

---

##### `lambdamicrovms`<sup>Optional</sup> <a name="lambdamicrovms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdamicrovms"></a>

```python
lambdamicrovms: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdamicrovms | AwsProvider#lambdamicrovms}

---

##### `lambdaweb`<sup>Optional</sup> <a name="lambdaweb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdaweb"></a>

```python
lambdaweb: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdaweb | AwsProvider#lambdaweb}

---

##### `launchwizard`<sup>Optional</sup> <a name="launchwizard" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.launchwizard"></a>

```python
launchwizard: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#launchwizard | AwsProvider#launchwizard}

---

##### `lex`<sup>Optional</sup> <a name="lex" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lex"></a>

```python
lex: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lex | AwsProvider#lex}

---

##### `lexmodelbuilding`<sup>Optional</sup> <a name="lexmodelbuilding" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuilding"></a>

```python
lexmodelbuilding: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelbuilding | AwsProvider#lexmodelbuilding}

---

##### `lexmodelbuildingservice`<sup>Optional</sup> <a name="lexmodelbuildingservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuildingservice"></a>

```python
lexmodelbuildingservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelbuildingservice | AwsProvider#lexmodelbuildingservice}

---

##### `lexmodels`<sup>Optional</sup> <a name="lexmodels" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodels"></a>

```python
lexmodels: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodels | AwsProvider#lexmodels}

---

##### `lexmodelsv2`<sup>Optional</sup> <a name="lexmodelsv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelsv2"></a>

```python
lexmodelsv2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelsv2 | AwsProvider#lexmodelsv2}

---

##### `lexv2_models`<sup>Optional</sup> <a name="lexv2_models" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexv2Models"></a>

```python
lexv2_models: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexv2models | AwsProvider#lexv2models}

---

##### `licensemanager`<sup>Optional</sup> <a name="licensemanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.licensemanager"></a>

```python
licensemanager: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#licensemanager | AwsProvider#licensemanager}

---

##### `lightsail`<sup>Optional</sup> <a name="lightsail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lightsail"></a>

```python
lightsail: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lightsail | AwsProvider#lightsail}

---

##### `location`<sup>Optional</sup> <a name="location" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.location"></a>

```python
location: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#location | AwsProvider#location}

---

##### `locationservice`<sup>Optional</sup> <a name="locationservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.locationservice"></a>

```python
locationservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#locationservice | AwsProvider#locationservice}

---

##### `logs`<sup>Optional</sup> <a name="logs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.logs"></a>

```python
logs: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#logs | AwsProvider#logs}

---

##### `m2`<sup>Optional</sup> <a name="m2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.m2"></a>

```python
m2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#m2 | AwsProvider#m2}

---

##### `macie2`<sup>Optional</sup> <a name="macie2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.macie2"></a>

```python
macie2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#macie2 | AwsProvider#macie2}

---

##### `mailmanager`<sup>Optional</sup> <a name="mailmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mailmanager"></a>

```python
mailmanager: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mailmanager | AwsProvider#mailmanager}

---

##### `managedgrafana`<sup>Optional</sup> <a name="managedgrafana" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.managedgrafana"></a>

```python
managedgrafana: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#managedgrafana | AwsProvider#managedgrafana}

---

##### `mediaconnect`<sup>Optional</sup> <a name="mediaconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconnect"></a>

```python
mediaconnect: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediaconnect | AwsProvider#mediaconnect}

---

##### `mediaconvert`<sup>Optional</sup> <a name="mediaconvert" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconvert"></a>

```python
mediaconvert: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediaconvert | AwsProvider#mediaconvert}

---

##### `medialive`<sup>Optional</sup> <a name="medialive" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.medialive"></a>

```python
medialive: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#medialive | AwsProvider#medialive}

---

##### `mediapackage`<sup>Optional</sup> <a name="mediapackage" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackage"></a>

```python
mediapackage: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackage | AwsProvider#mediapackage}

---

##### `mediapackagev2`<sup>Optional</sup> <a name="mediapackagev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagev2"></a>

```python
mediapackagev2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackagev2 | AwsProvider#mediapackagev2}

---

##### `mediapackagevod`<sup>Optional</sup> <a name="mediapackagevod" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagevod"></a>

```python
mediapackagevod: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackagevod | AwsProvider#mediapackagevod}

---

##### `mediastore`<sup>Optional</sup> <a name="mediastore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediastore"></a>

```python
mediastore: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediastore | AwsProvider#mediastore}

---

##### `memorydb`<sup>Optional</sup> <a name="memorydb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.memorydb"></a>

```python
memorydb: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#memorydb | AwsProvider#memorydb}

---

##### `mgn`<sup>Optional</sup> <a name="mgn" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mgn"></a>

```python
mgn: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mgn | AwsProvider#mgn}

---

##### `mpa`<sup>Optional</sup> <a name="mpa" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mpa"></a>

```python
mpa: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mpa | AwsProvider#mpa}

---

##### `mq`<sup>Optional</sup> <a name="mq" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mq"></a>

```python
mq: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mq | AwsProvider#mq}

---

##### `msk`<sup>Optional</sup> <a name="msk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.msk"></a>

```python
msk: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#msk | AwsProvider#msk}

---

##### `mwaa`<sup>Optional</sup> <a name="mwaa" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaa"></a>

```python
mwaa: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mwaa | AwsProvider#mwaa}

---

##### `mwaaserverless`<sup>Optional</sup> <a name="mwaaserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaaserverless"></a>

```python
mwaaserverless: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mwaaserverless | AwsProvider#mwaaserverless}

---

##### `neptune`<sup>Optional</sup> <a name="neptune" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptune"></a>

```python
neptune: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#neptune | AwsProvider#neptune}

---

##### `neptunegraph`<sup>Optional</sup> <a name="neptunegraph" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptunegraph"></a>

```python
neptunegraph: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#neptunegraph | AwsProvider#neptunegraph}

---

##### `networkfirewall`<sup>Optional</sup> <a name="networkfirewall" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkfirewall"></a>

```python
networkfirewall: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkfirewall | AwsProvider#networkfirewall}

---

##### `networkflowmonitor`<sup>Optional</sup> <a name="networkflowmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkflowmonitor"></a>

```python
networkflowmonitor: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkflowmonitor | AwsProvider#networkflowmonitor}

---

##### `networkmanager`<sup>Optional</sup> <a name="networkmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmanager"></a>

```python
networkmanager: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkmanager | AwsProvider#networkmanager}

---

##### `networkmonitor`<sup>Optional</sup> <a name="networkmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmonitor"></a>

```python
networkmonitor: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkmonitor | AwsProvider#networkmonitor}

---

##### `networksecuritymanager`<sup>Optional</sup> <a name="networksecuritymanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networksecuritymanager"></a>

```python
networksecuritymanager: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networksecuritymanager | AwsProvider#networksecuritymanager}

---

##### `notifications`<sup>Optional</sup> <a name="notifications" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notifications"></a>

```python
notifications: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#notifications | AwsProvider#notifications}

---

##### `notificationscontacts`<sup>Optional</sup> <a name="notificationscontacts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notificationscontacts"></a>

```python
notificationscontacts: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#notificationscontacts | AwsProvider#notificationscontacts}

---

##### `oam`<sup>Optional</sup> <a name="oam" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.oam"></a>

```python
oam: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#oam | AwsProvider#oam}

---

##### `observabilityadmin`<sup>Optional</sup> <a name="observabilityadmin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.observabilityadmin"></a>

```python
observabilityadmin: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#observabilityadmin | AwsProvider#observabilityadmin}

---

##### `odb`<sup>Optional</sup> <a name="odb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.odb"></a>

```python
odb: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#odb | AwsProvider#odb}

---

##### `opensearch`<sup>Optional</sup> <a name="opensearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearch"></a>

```python
opensearch: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearch | AwsProvider#opensearch}

---

##### `opensearchingestion`<sup>Optional</sup> <a name="opensearchingestion" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchingestion"></a>

```python
opensearchingestion: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchingestion | AwsProvider#opensearchingestion}

---

##### `opensearchserverless`<sup>Optional</sup> <a name="opensearchserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchserverless"></a>

```python
opensearchserverless: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchserverless | AwsProvider#opensearchserverless}

---

##### `opensearchservice`<sup>Optional</sup> <a name="opensearchservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchservice"></a>

```python
opensearchservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchservice | AwsProvider#opensearchservice}

---

##### `organizations`<sup>Optional</sup> <a name="organizations" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.organizations"></a>

```python
organizations: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#organizations | AwsProvider#organizations}

---

##### `osis`<sup>Optional</sup> <a name="osis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.osis"></a>

```python
osis: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#osis | AwsProvider#osis}

---

##### `outposts`<sup>Optional</sup> <a name="outposts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.outposts"></a>

```python
outposts: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#outposts | AwsProvider#outposts}

---

##### `paymentcryptography`<sup>Optional</sup> <a name="paymentcryptography" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.paymentcryptography"></a>

```python
paymentcryptography: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#paymentcryptography | AwsProvider#paymentcryptography}

---

##### `pcaconnectorad`<sup>Optional</sup> <a name="pcaconnectorad" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcaconnectorad"></a>

```python
pcaconnectorad: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pcaconnectorad | AwsProvider#pcaconnectorad}

---

##### `pcs`<sup>Optional</sup> <a name="pcs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcs"></a>

```python
pcs: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pcs | AwsProvider#pcs}

---

##### `pinpoint`<sup>Optional</sup> <a name="pinpoint" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpoint"></a>

```python
pinpoint: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pinpoint | AwsProvider#pinpoint}

---

##### `pinpointsmsvoicev2`<sup>Optional</sup> <a name="pinpointsmsvoicev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpointsmsvoicev2"></a>

```python
pinpointsmsvoicev2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pinpointsmsvoicev2 | AwsProvider#pinpointsmsvoicev2}

---

##### `pipes`<sup>Optional</sup> <a name="pipes" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pipes"></a>

```python
pipes: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pipes | AwsProvider#pipes}

---

##### `polly`<sup>Optional</sup> <a name="polly" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.polly"></a>

```python
polly: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#polly | AwsProvider#polly}

---

##### `pricing`<sup>Optional</sup> <a name="pricing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricing"></a>

```python
pricing: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pricing | AwsProvider#pricing}

---

##### `pricingplanmanager`<sup>Optional</sup> <a name="pricingplanmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricingplanmanager"></a>

```python
pricingplanmanager: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pricingplanmanager | AwsProvider#pricingplanmanager}

---

##### `prometheus`<sup>Optional</sup> <a name="prometheus" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheus"></a>

```python
prometheus: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#prometheus | AwsProvider#prometheus}

---

##### `prometheusservice`<sup>Optional</sup> <a name="prometheusservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheusservice"></a>

```python
prometheusservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#prometheusservice | AwsProvider#prometheusservice}

---

##### `qbusiness`<sup>Optional</sup> <a name="qbusiness" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qbusiness"></a>

```python
qbusiness: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#qbusiness | AwsProvider#qbusiness}

---

##### `qldb`<sup>Optional</sup> <a name="qldb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qldb"></a>

```python
qldb: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#qldb | AwsProvider#qldb}

---

##### `quicksight`<sup>Optional</sup> <a name="quicksight" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.quicksight"></a>

```python
quicksight: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#quicksight | AwsProvider#quicksight}

---

##### `ram`<sup>Optional</sup> <a name="ram" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ram"></a>

```python
ram: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ram | AwsProvider#ram}

---

##### `rbin`<sup>Optional</sup> <a name="rbin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rbin"></a>

```python
rbin: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rbin | AwsProvider#rbin}

---

##### `rds`<sup>Optional</sup> <a name="rds" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rds"></a>

```python
rds: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rds | AwsProvider#rds}

---

##### `rdsdata`<sup>Optional</sup> <a name="rdsdata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdata"></a>

```python
rdsdata: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rdsdata | AwsProvider#rdsdata}

---

##### `rdsdataservice`<sup>Optional</sup> <a name="rdsdataservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdataservice"></a>

```python
rdsdataservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rdsdataservice | AwsProvider#rdsdataservice}

---

##### `recyclebin`<sup>Optional</sup> <a name="recyclebin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.recyclebin"></a>

```python
recyclebin: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#recyclebin | AwsProvider#recyclebin}

---

##### `redshift`<sup>Optional</sup> <a name="redshift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshift"></a>

```python
redshift: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshift | AwsProvider#redshift}

---

##### `redshiftdata`<sup>Optional</sup> <a name="redshiftdata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdata"></a>

```python
redshiftdata: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftdata | AwsProvider#redshiftdata}

---

##### `redshiftdataapiservice`<sup>Optional</sup> <a name="redshiftdataapiservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdataapiservice"></a>

```python
redshiftdataapiservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftdataapiservice | AwsProvider#redshiftdataapiservice}

---

##### `redshiftserverless`<sup>Optional</sup> <a name="redshiftserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftserverless"></a>

```python
redshiftserverless: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftserverless | AwsProvider#redshiftserverless}

---

##### `rekognition`<sup>Optional</sup> <a name="rekognition" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rekognition"></a>

```python
rekognition: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rekognition | AwsProvider#rekognition}

---

##### `resiliencehub`<sup>Optional</sup> <a name="resiliencehub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehub"></a>

```python
resiliencehub: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resiliencehub | AwsProvider#resiliencehub}

---

##### `resiliencehubv2`<sup>Optional</sup> <a name="resiliencehubv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehubv2"></a>

```python
resiliencehubv2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resiliencehubv2 | AwsProvider#resiliencehubv2}

---

##### `resourceexplorer2`<sup>Optional</sup> <a name="resourceexplorer2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourceexplorer2"></a>

```python
resourceexplorer2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourceexplorer2 | AwsProvider#resourceexplorer2}

---

##### `resourcegroups`<sup>Optional</sup> <a name="resourcegroups" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroups"></a>

```python
resourcegroups: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroups | AwsProvider#resourcegroups}

---

##### `resourcegroupstagging`<sup>Optional</sup> <a name="resourcegroupstagging" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstagging"></a>

```python
resourcegroupstagging: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroupstagging | AwsProvider#resourcegroupstagging}

---

##### `resourcegroupstaggingapi`<sup>Optional</sup> <a name="resourcegroupstaggingapi" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstaggingapi"></a>

```python
resourcegroupstaggingapi: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroupstaggingapi | AwsProvider#resourcegroupstaggingapi}

---

##### `rolesanywhere`<sup>Optional</sup> <a name="rolesanywhere" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rolesanywhere"></a>

```python
rolesanywhere: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rolesanywhere | AwsProvider#rolesanywhere}

---

##### `route53`<sup>Optional</sup> <a name="route53" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53"></a>

```python
route53: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53 | AwsProvider#route53}

---

##### `route53_domains`<sup>Optional</sup> <a name="route53_domains" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Domains"></a>

```python
route53_domains: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53domains | AwsProvider#route53domains}

---

##### `route53_profiles`<sup>Optional</sup> <a name="route53_profiles" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Profiles"></a>

```python
route53_profiles: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53profiles | AwsProvider#route53profiles}

---

##### `route53_recoverycontrolconfig`<sup>Optional</sup> <a name="route53_recoverycontrolconfig" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoverycontrolconfig"></a>

```python
route53_recoverycontrolconfig: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53recoverycontrolconfig | AwsProvider#route53recoverycontrolconfig}

---

##### `route53_recoveryreadiness`<sup>Optional</sup> <a name="route53_recoveryreadiness" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoveryreadiness"></a>

```python
route53_recoveryreadiness: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53recoveryreadiness | AwsProvider#route53recoveryreadiness}

---

##### `route53_resolver`<sup>Optional</sup> <a name="route53_resolver" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Resolver"></a>

```python
route53_resolver: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53resolver | AwsProvider#route53resolver}

---

##### `rum`<sup>Optional</sup> <a name="rum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rum"></a>

```python
rum: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rum | AwsProvider#rum}

---

##### `s3`<sup>Optional</sup> <a name="s3" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3"></a>

```python
s3: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3 | AwsProvider#s3}

---

##### `s3_api`<sup>Optional</sup> <a name="s3_api" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Api"></a>

```python
s3_api: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3api | AwsProvider#s3api}

---

##### `s3_control`<sup>Optional</sup> <a name="s3_control" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Control"></a>

```python
s3_control: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3control | AwsProvider#s3control}

---

##### `s3_files`<sup>Optional</sup> <a name="s3_files" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Files"></a>

```python
s3_files: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3files | AwsProvider#s3files}

---

##### `s3_outposts`<sup>Optional</sup> <a name="s3_outposts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Outposts"></a>

```python
s3_outposts: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3outposts | AwsProvider#s3outposts}

---

##### `s3_tables`<sup>Optional</sup> <a name="s3_tables" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Tables"></a>

```python
s3_tables: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3tables | AwsProvider#s3tables}

---

##### `s3_vectors`<sup>Optional</sup> <a name="s3_vectors" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Vectors"></a>

```python
s3_vectors: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3vectors | AwsProvider#s3vectors}

---

##### `sagemaker`<sup>Optional</sup> <a name="sagemaker" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sagemaker"></a>

```python
sagemaker: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sagemaker | AwsProvider#sagemaker}

---

##### `savingsplans`<sup>Optional</sup> <a name="savingsplans" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.savingsplans"></a>

```python
savingsplans: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#savingsplans | AwsProvider#savingsplans}

---

##### `scheduler`<sup>Optional</sup> <a name="scheduler" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.scheduler"></a>

```python
scheduler: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#scheduler | AwsProvider#scheduler}

---

##### `schemas`<sup>Optional</sup> <a name="schemas" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.schemas"></a>

```python
schemas: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#schemas | AwsProvider#schemas}

---

##### `secretsmanager`<sup>Optional</sup> <a name="secretsmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.secretsmanager"></a>

```python
secretsmanager: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#secretsmanager | AwsProvider#secretsmanager}

---

##### `securityhub`<sup>Optional</sup> <a name="securityhub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityhub"></a>

```python
securityhub: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securityhub | AwsProvider#securityhub}

---

##### `securityir`<sup>Optional</sup> <a name="securityir" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityir"></a>

```python
securityir: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securityir | AwsProvider#securityir}

---

##### `securitylake`<sup>Optional</sup> <a name="securitylake" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securitylake"></a>

```python
securitylake: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securitylake | AwsProvider#securitylake}

---

##### `serverlessapplicationrepository`<sup>Optional</sup> <a name="serverlessapplicationrepository" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapplicationrepository"></a>

```python
serverlessapplicationrepository: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessapplicationrepository | AwsProvider#serverlessapplicationrepository}

---

##### `serverlessapprepo`<sup>Optional</sup> <a name="serverlessapprepo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapprepo"></a>

```python
serverlessapprepo: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessapprepo | AwsProvider#serverlessapprepo}

---

##### `serverlessrepo`<sup>Optional</sup> <a name="serverlessrepo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessrepo"></a>

```python
serverlessrepo: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessrepo | AwsProvider#serverlessrepo}

---

##### `servicecatalog`<sup>Optional</sup> <a name="servicecatalog" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalog"></a>

```python
servicecatalog: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicecatalog | AwsProvider#servicecatalog}

---

##### `servicecatalogappregistry`<sup>Optional</sup> <a name="servicecatalogappregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalogappregistry"></a>

```python
servicecatalogappregistry: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicecatalogappregistry | AwsProvider#servicecatalogappregistry}

---

##### `servicediscovery`<sup>Optional</sup> <a name="servicediscovery" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicediscovery"></a>

```python
servicediscovery: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicediscovery | AwsProvider#servicediscovery}

---

##### `servicequotas`<sup>Optional</sup> <a name="servicequotas" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicequotas"></a>

```python
servicequotas: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicequotas | AwsProvider#servicequotas}

---

##### `ses`<sup>Optional</sup> <a name="ses" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ses"></a>

```python
ses: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ses | AwsProvider#ses}

---

##### `sesv2`<sup>Optional</sup> <a name="sesv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sesv2"></a>

```python
sesv2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sesv2 | AwsProvider#sesv2}

---

##### `sfn`<sup>Optional</sup> <a name="sfn" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sfn"></a>

```python
sfn: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sfn | AwsProvider#sfn}

---

##### `shield`<sup>Optional</sup> <a name="shield" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.shield"></a>

```python
shield: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shield | AwsProvider#shield}

---

##### `signer`<sup>Optional</sup> <a name="signer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.signer"></a>

```python
signer: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#signer | AwsProvider#signer}

---

##### `sns`<sup>Optional</sup> <a name="sns" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sns"></a>

```python
sns: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sns | AwsProvider#sns}

---

##### `sqs`<sup>Optional</sup> <a name="sqs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sqs"></a>

```python
sqs: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sqs | AwsProvider#sqs}

---

##### `ssm`<sup>Optional</sup> <a name="ssm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssm"></a>

```python
ssm: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssm | AwsProvider#ssm}

---

##### `ssmcontacts`<sup>Optional</sup> <a name="ssmcontacts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmcontacts"></a>

```python
ssmcontacts: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmcontacts | AwsProvider#ssmcontacts}

---

##### `ssmincidents`<sup>Optional</sup> <a name="ssmincidents" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmincidents"></a>

```python
ssmincidents: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmincidents | AwsProvider#ssmincidents}

---

##### `ssmquicksetup`<sup>Optional</sup> <a name="ssmquicksetup" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmquicksetup"></a>

```python
ssmquicksetup: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmquicksetup | AwsProvider#ssmquicksetup}

---

##### `ssmsap`<sup>Optional</sup> <a name="ssmsap" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmsap"></a>

```python
ssmsap: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmsap | AwsProvider#ssmsap}

---

##### `sso`<sup>Optional</sup> <a name="sso" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sso"></a>

```python
sso: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sso | AwsProvider#sso}

---

##### `ssoadmin`<sup>Optional</sup> <a name="ssoadmin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssoadmin"></a>

```python
ssoadmin: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssoadmin | AwsProvider#ssoadmin}

---

##### `stepfunctions`<sup>Optional</sup> <a name="stepfunctions" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.stepfunctions"></a>

```python
stepfunctions: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#stepfunctions | AwsProvider#stepfunctions}

---

##### `storagegateway`<sup>Optional</sup> <a name="storagegateway" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.storagegateway"></a>

```python
storagegateway: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#storagegateway | AwsProvider#storagegateway}

---

##### `sts`<sup>Optional</sup> <a name="sts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sts"></a>

```python
sts: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sts | AwsProvider#sts}

---

##### `swf`<sup>Optional</sup> <a name="swf" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.swf"></a>

```python
swf: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#swf | AwsProvider#swf}

---

##### `synthetics`<sup>Optional</sup> <a name="synthetics" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.synthetics"></a>

```python
synthetics: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#synthetics | AwsProvider#synthetics}

---

##### `taxsettings`<sup>Optional</sup> <a name="taxsettings" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.taxsettings"></a>

```python
taxsettings: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#taxsettings | AwsProvider#taxsettings}

---

##### `timestreaminfluxdb`<sup>Optional</sup> <a name="timestreaminfluxdb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreaminfluxdb"></a>

```python
timestreaminfluxdb: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreaminfluxdb | AwsProvider#timestreaminfluxdb}

---

##### `timestreamquery`<sup>Optional</sup> <a name="timestreamquery" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamquery"></a>

```python
timestreamquery: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreamquery | AwsProvider#timestreamquery}

---

##### `timestreamwrite`<sup>Optional</sup> <a name="timestreamwrite" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamwrite"></a>

```python
timestreamwrite: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreamwrite | AwsProvider#timestreamwrite}

---

##### `transcribe`<sup>Optional</sup> <a name="transcribe" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribe"></a>

```python
transcribe: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transcribe | AwsProvider#transcribe}

---

##### `transcribeservice`<sup>Optional</sup> <a name="transcribeservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribeservice"></a>

```python
transcribeservice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transcribeservice | AwsProvider#transcribeservice}

---

##### `transfer`<sup>Optional</sup> <a name="transfer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transfer"></a>

```python
transfer: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transfer | AwsProvider#transfer}

---

##### `uxc`<sup>Optional</sup> <a name="uxc" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.uxc"></a>

```python
uxc: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#uxc | AwsProvider#uxc}

---

##### `verifiedpermissions`<sup>Optional</sup> <a name="verifiedpermissions" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.verifiedpermissions"></a>

```python
verifiedpermissions: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#verifiedpermissions | AwsProvider#verifiedpermissions}

---

##### `vpclattice`<sup>Optional</sup> <a name="vpclattice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.vpclattice"></a>

```python
vpclattice: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#vpclattice | AwsProvider#vpclattice}

---

##### `waf`<sup>Optional</sup> <a name="waf" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.waf"></a>

```python
waf: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#waf | AwsProvider#waf}

---

##### `wafregional`<sup>Optional</sup> <a name="wafregional" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafregional"></a>

```python
wafregional: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wafregional | AwsProvider#wafregional}

---

##### `wafv2`<sup>Optional</sup> <a name="wafv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafv2"></a>

```python
wafv2: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wafv2 | AwsProvider#wafv2}

---

##### `wellarchitected`<sup>Optional</sup> <a name="wellarchitected" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wellarchitected"></a>

```python
wellarchitected: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wellarchitected | AwsProvider#wellarchitected}

---

##### `workmail`<sup>Optional</sup> <a name="workmail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workmail"></a>

```python
workmail: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workmail | AwsProvider#workmail}

---

##### `workspaces`<sup>Optional</sup> <a name="workspaces" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspaces"></a>

```python
workspaces: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workspaces | AwsProvider#workspaces}

---

##### `workspacesweb`<sup>Optional</sup> <a name="workspacesweb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspacesweb"></a>

```python
workspacesweb: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workspacesweb | AwsProvider#workspacesweb}

---

##### `xray`<sup>Optional</sup> <a name="xray" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.xray"></a>

```python
xray: str
```

- *Type:* str

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#xray | AwsProvider#xray}

---

### AwsProviderIgnoreTags <a name="AwsProviderIgnoreTags" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.Initializer"></a>

```python
from cdktn_provider_aws import provider

provider.AwsProviderIgnoreTags(
  key_prefixes: typing.List[str] = None,
  keys: typing.List[str] = None
)
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keyPrefixes">key_prefixes</a></code> | <code>typing.List[str]</code> | Resource tag key prefixes to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEY_PREFIXES environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keys">keys</a></code> | <code>typing.List[str]</code> | Resource tag keys to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEYS environment variable. |

---

##### `key_prefixes`<sup>Optional</sup> <a name="key_prefixes" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keyPrefixes"></a>

```python
key_prefixes: typing.List[str]
```

- *Type:* typing.List[str]

Resource tag key prefixes to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEY_PREFIXES environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#key_prefixes | AwsProvider#key_prefixes}

---

##### `keys`<sup>Optional</sup> <a name="keys" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keys"></a>

```python
keys: typing.List[str]
```

- *Type:* typing.List[str]

Resource tag keys to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEYS environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#keys | AwsProvider#keys}

---



