# `provider` Submodule <a name="`provider` Submodule" id="@cdktn/provider-aws.provider"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### AwsProvider <a name="AwsProvider" id="@cdktn/provider-aws.provider.AwsProvider"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable

Represents a {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs | aws}.

#### Initializers <a name="Initializers" id="@cdktn/provider-aws.provider.AwsProvider.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/aws/v27/provider"

provider.NewAwsProvider(scope Construct, id *string, config AwsProviderConfig) AwsProvider
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig">AwsProviderConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Optional</sup> <a name="config" id="@cdktn/provider-aws.provider.AwsProvider.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-aws.provider.AwsProviderConfig">AwsProviderConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toHclTerraform">ToHclTerraform</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAccessKey">ResetAccessKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAlias">ResetAlias</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAllowedAccountIds">ResetAllowedAccountIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAssumeRole">ResetAssumeRole</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetAssumeRoleWithWebIdentity">ResetAssumeRoleWithWebIdentity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetCustomCaBundle">ResetCustomCaBundle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetDefaultTags">ResetDefaultTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpoint">ResetEc2MetadataServiceEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpointMode">ResetEc2MetadataServiceEndpointMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetEndpoints">ResetEndpoints</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetForbiddenAccountIds">ResetForbiddenAccountIds</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetHttpProxy">ResetHttpProxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetHttpsProxy">ResetHttpsProxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetIgnoreTags">ResetIgnoreTags</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetInsecure">ResetInsecure</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetMaxRetries">ResetMaxRetries</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetNoProxy">ResetNoProxy</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetProfile">ResetProfile</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetRegion">ResetRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetRetryMode">ResetRetryMode</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetS3UsEast1RegionalEndpoint">ResetS3UsEast1RegionalEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetS3UsePathStyle">ResetS3UsePathStyle</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSecretKey">ResetSecretKey</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSharedConfigFiles">ResetSharedConfigFiles</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSharedCredentialsFiles">ResetSharedCredentialsFiles</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipCredentialsValidation">ResetSkipCredentialsValidation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipMetadataApiCheck">ResetSkipMetadataApiCheck</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipRegionValidation">ResetSkipRegionValidation</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetSkipRequestingAccountId">ResetSkipRequestingAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetStsRegion">ResetStsRegion</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetTagPolicyCompliance">ResetTagPolicyCompliance</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetToken">ResetToken</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetTokenBucketRateLimiterCapacity">ResetTokenBucketRateLimiterCapacity</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUseDualstackEndpoint">ResetUseDualstackEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUseFipsEndpoint">ResetUseFipsEndpoint</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.resetUserAgent">ResetUserAgent</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-aws.provider.AwsProvider.toString"></a>

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-aws.provider.AwsProvider.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-aws.provider.AwsProvider.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-aws.provider.AwsProvider.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-aws.provider.AwsProvider.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-aws.provider.AwsProvider.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-aws.provider.AwsProvider.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-aws.provider.AwsProvider.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-aws.provider.AwsProvider.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-aws.provider.AwsProvider.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-aws.provider.AwsProvider.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ResetAccessKey` <a name="ResetAccessKey" id="@cdktn/provider-aws.provider.AwsProvider.resetAccessKey"></a>

```go
func ResetAccessKey()
```

##### `ResetAlias` <a name="ResetAlias" id="@cdktn/provider-aws.provider.AwsProvider.resetAlias"></a>

```go
func ResetAlias()
```

##### `ResetAllowedAccountIds` <a name="ResetAllowedAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.resetAllowedAccountIds"></a>

```go
func ResetAllowedAccountIds()
```

##### `ResetAssumeRole` <a name="ResetAssumeRole" id="@cdktn/provider-aws.provider.AwsProvider.resetAssumeRole"></a>

```go
func ResetAssumeRole()
```

##### `ResetAssumeRoleWithWebIdentity` <a name="ResetAssumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProvider.resetAssumeRoleWithWebIdentity"></a>

```go
func ResetAssumeRoleWithWebIdentity()
```

##### `ResetCustomCaBundle` <a name="ResetCustomCaBundle" id="@cdktn/provider-aws.provider.AwsProvider.resetCustomCaBundle"></a>

```go
func ResetCustomCaBundle()
```

##### `ResetDefaultTags` <a name="ResetDefaultTags" id="@cdktn/provider-aws.provider.AwsProvider.resetDefaultTags"></a>

```go
func ResetDefaultTags()
```

##### `ResetEc2MetadataServiceEndpoint` <a name="ResetEc2MetadataServiceEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpoint"></a>

```go
func ResetEc2MetadataServiceEndpoint()
```

##### `ResetEc2MetadataServiceEndpointMode` <a name="ResetEc2MetadataServiceEndpointMode" id="@cdktn/provider-aws.provider.AwsProvider.resetEc2MetadataServiceEndpointMode"></a>

```go
func ResetEc2MetadataServiceEndpointMode()
```

##### `ResetEndpoints` <a name="ResetEndpoints" id="@cdktn/provider-aws.provider.AwsProvider.resetEndpoints"></a>

```go
func ResetEndpoints()
```

##### `ResetForbiddenAccountIds` <a name="ResetForbiddenAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.resetForbiddenAccountIds"></a>

```go
func ResetForbiddenAccountIds()
```

##### `ResetHttpProxy` <a name="ResetHttpProxy" id="@cdktn/provider-aws.provider.AwsProvider.resetHttpProxy"></a>

```go
func ResetHttpProxy()
```

##### `ResetHttpsProxy` <a name="ResetHttpsProxy" id="@cdktn/provider-aws.provider.AwsProvider.resetHttpsProxy"></a>

```go
func ResetHttpsProxy()
```

##### `ResetIgnoreTags` <a name="ResetIgnoreTags" id="@cdktn/provider-aws.provider.AwsProvider.resetIgnoreTags"></a>

```go
func ResetIgnoreTags()
```

##### `ResetInsecure` <a name="ResetInsecure" id="@cdktn/provider-aws.provider.AwsProvider.resetInsecure"></a>

```go
func ResetInsecure()
```

##### `ResetMaxRetries` <a name="ResetMaxRetries" id="@cdktn/provider-aws.provider.AwsProvider.resetMaxRetries"></a>

```go
func ResetMaxRetries()
```

##### `ResetNoProxy` <a name="ResetNoProxy" id="@cdktn/provider-aws.provider.AwsProvider.resetNoProxy"></a>

```go
func ResetNoProxy()
```

##### `ResetProfile` <a name="ResetProfile" id="@cdktn/provider-aws.provider.AwsProvider.resetProfile"></a>

```go
func ResetProfile()
```

##### `ResetRegion` <a name="ResetRegion" id="@cdktn/provider-aws.provider.AwsProvider.resetRegion"></a>

```go
func ResetRegion()
```

##### `ResetRetryMode` <a name="ResetRetryMode" id="@cdktn/provider-aws.provider.AwsProvider.resetRetryMode"></a>

```go
func ResetRetryMode()
```

##### `ResetS3UsEast1RegionalEndpoint` <a name="ResetS3UsEast1RegionalEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetS3UsEast1RegionalEndpoint"></a>

```go
func ResetS3UsEast1RegionalEndpoint()
```

##### `ResetS3UsePathStyle` <a name="ResetS3UsePathStyle" id="@cdktn/provider-aws.provider.AwsProvider.resetS3UsePathStyle"></a>

```go
func ResetS3UsePathStyle()
```

##### `ResetSecretKey` <a name="ResetSecretKey" id="@cdktn/provider-aws.provider.AwsProvider.resetSecretKey"></a>

```go
func ResetSecretKey()
```

##### `ResetSharedConfigFiles` <a name="ResetSharedConfigFiles" id="@cdktn/provider-aws.provider.AwsProvider.resetSharedConfigFiles"></a>

```go
func ResetSharedConfigFiles()
```

##### `ResetSharedCredentialsFiles` <a name="ResetSharedCredentialsFiles" id="@cdktn/provider-aws.provider.AwsProvider.resetSharedCredentialsFiles"></a>

```go
func ResetSharedCredentialsFiles()
```

##### `ResetSkipCredentialsValidation` <a name="ResetSkipCredentialsValidation" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipCredentialsValidation"></a>

```go
func ResetSkipCredentialsValidation()
```

##### `ResetSkipMetadataApiCheck` <a name="ResetSkipMetadataApiCheck" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipMetadataApiCheck"></a>

```go
func ResetSkipMetadataApiCheck()
```

##### `ResetSkipRegionValidation` <a name="ResetSkipRegionValidation" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipRegionValidation"></a>

```go
func ResetSkipRegionValidation()
```

##### `ResetSkipRequestingAccountId` <a name="ResetSkipRequestingAccountId" id="@cdktn/provider-aws.provider.AwsProvider.resetSkipRequestingAccountId"></a>

```go
func ResetSkipRequestingAccountId()
```

##### `ResetStsRegion` <a name="ResetStsRegion" id="@cdktn/provider-aws.provider.AwsProvider.resetStsRegion"></a>

```go
func ResetStsRegion()
```

##### `ResetTagPolicyCompliance` <a name="ResetTagPolicyCompliance" id="@cdktn/provider-aws.provider.AwsProvider.resetTagPolicyCompliance"></a>

```go
func ResetTagPolicyCompliance()
```

##### `ResetToken` <a name="ResetToken" id="@cdktn/provider-aws.provider.AwsProvider.resetToken"></a>

```go
func ResetToken()
```

##### `ResetTokenBucketRateLimiterCapacity` <a name="ResetTokenBucketRateLimiterCapacity" id="@cdktn/provider-aws.provider.AwsProvider.resetTokenBucketRateLimiterCapacity"></a>

```go
func ResetTokenBucketRateLimiterCapacity()
```

##### `ResetUseDualstackEndpoint` <a name="ResetUseDualstackEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetUseDualstackEndpoint"></a>

```go
func ResetUseDualstackEndpoint()
```

##### `ResetUseFipsEndpoint` <a name="ResetUseFipsEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.resetUseFipsEndpoint"></a>

```go
func ResetUseFipsEndpoint()
```

##### `ResetUserAgent` <a name="ResetUserAgent" id="@cdktn/provider-aws.provider.AwsProvider.resetUserAgent"></a>

```go
func ResetUserAgent()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider">IsTerraformProvider</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a AwsProvider resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-aws.provider.AwsProvider.isConstruct"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/aws/v27/provider"

provider.AwsProvider_IsConstruct(x interface{}) *bool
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

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/aws/v27/provider"

provider.AwsProvider_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformProvider` <a name="IsTerraformProvider" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/aws/v27/provider"

provider.AwsProvider_IsTerraformProvider(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-aws.provider.AwsProvider.isTerraformProvider.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/aws/v27/provider"

provider.AwsProvider_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a AwsProvider resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the AwsProvider to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing AwsProvider that should be imported.

Refer to the {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-aws.provider.AwsProvider.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the AwsProvider to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.metaAttributes">MetaAttributes</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.terraformProviderSource">TerraformProviderSource</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.alias">Alias</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.functions">Functions</a></code> | <code>github.com/cdktn-io/cdktn-provider-aws-go/aws/v27.providerFunctions.AwsProviderFunctions</code> | Provider-defined functions of the aws provider. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.accessKeyInput">AccessKeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.aliasInput">AliasInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIdsInput">AllowedAccountIdsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleInput">AssumeRoleInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentityInput">AssumeRoleWithWebIdentityInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.customCaBundleInput">CustomCaBundleInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.defaultTagsInput">DefaultTagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointInput">Ec2MetadataServiceEndpointInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointModeInput">Ec2MetadataServiceEndpointModeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.endpointsInput">EndpointsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIdsInput">ForbiddenAccountIdsInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpProxyInput">HttpProxyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpsProxyInput">HttpsProxyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ignoreTagsInput">IgnoreTagsInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.insecureInput">InsecureInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.maxRetriesInput">MaxRetriesInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.noProxyInput">NoProxyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.profileInput">ProfileInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.regionInput">RegionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.retryModeInput">RetryModeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpointInput">S3UsEast1RegionalEndpointInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyleInput">S3UsePathStyleInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.secretKeyInput">SecretKeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFilesInput">SharedConfigFilesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFilesInput">SharedCredentialsFilesInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidationInput">SkipCredentialsValidationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheckInput">SkipMetadataApiCheckInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidationInput">SkipRegionValidationInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountIdInput">SkipRequestingAccountIdInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.stsRegionInput">StsRegionInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyComplianceInput">TagPolicyComplianceInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacityInput">TokenBucketRateLimiterCapacityInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenInput">TokenInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpointInput">UseDualstackEndpointInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpointInput">UseFipsEndpointInput</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.userAgentInput">UserAgentInput</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.accessKey">AccessKey</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIds">AllowedAccountIds</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRole">AssumeRole</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentity">AssumeRoleWithWebIdentity</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.customCaBundle">CustomCaBundle</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.defaultTags">DefaultTags</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpoint">Ec2MetadataServiceEndpoint</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointMode">Ec2MetadataServiceEndpointMode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.endpoints">Endpoints</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIds">ForbiddenAccountIds</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpProxy">HttpProxy</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.httpsProxy">HttpsProxy</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.ignoreTags">IgnoreTags</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.insecure">Insecure</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.maxRetries">MaxRetries</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.noProxy">NoProxy</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.profile">Profile</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.region">Region</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.retryMode">RetryMode</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpoint">S3UsEast1RegionalEndpoint</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyle">S3UsePathStyle</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.secretKey">SecretKey</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFiles">SharedConfigFiles</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFiles">SharedCredentialsFiles</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidation">SkipCredentialsValidation</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheck">SkipMetadataApiCheck</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidation">SkipRegionValidation</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountId">SkipRequestingAccountId</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.stsRegion">StsRegion</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyCompliance">TagPolicyCompliance</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.token">Token</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacity">TokenBucketRateLimiterCapacity</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpoint">UseDualstackEndpoint</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpoint">UseFipsEndpoint</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.userAgent">UserAgent</a></code> | <code>*[]*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-aws.provider.AwsProvider.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-aws.provider.AwsProvider.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-aws.provider.AwsProvider.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-aws.provider.AwsProvider.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `MetaAttributes`<sup>Required</sup> <a name="MetaAttributes" id="@cdktn/provider-aws.provider.AwsProvider.property.metaAttributes"></a>

```go
func MetaAttributes() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `TerraformProviderSource`<sup>Optional</sup> <a name="TerraformProviderSource" id="@cdktn/provider-aws.provider.AwsProvider.property.terraformProviderSource"></a>

```go
func TerraformProviderSource() *string
```

- *Type:* *string

---

##### `Alias`<sup>Optional</sup> <a name="Alias" id="@cdktn/provider-aws.provider.AwsProvider.property.alias"></a>

```go
func Alias() *string
```

- *Type:* *string

---

##### `Functions`<sup>Required</sup> <a name="Functions" id="@cdktn/provider-aws.provider.AwsProvider.property.functions"></a>

```go
func Functions() AwsProviderFunctions
```

- *Type:* github.com/cdktn-io/cdktn-provider-aws-go/aws/v27.providerFunctions.AwsProviderFunctions

Provider-defined functions of the aws provider.

---

##### `AccessKeyInput`<sup>Optional</sup> <a name="AccessKeyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.accessKeyInput"></a>

```go
func AccessKeyInput() *string
```

- *Type:* *string

---

##### `AliasInput`<sup>Optional</sup> <a name="AliasInput" id="@cdktn/provider-aws.provider.AwsProvider.property.aliasInput"></a>

```go
func AliasInput() *string
```

- *Type:* *string

---

##### `AllowedAccountIdsInput`<sup>Optional</sup> <a name="AllowedAccountIdsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIdsInput"></a>

```go
func AllowedAccountIdsInput() *[]*string
```

- *Type:* *[]*string

---

##### `AssumeRoleInput`<sup>Optional</sup> <a name="AssumeRoleInput" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleInput"></a>

```go
func AssumeRoleInput() interface{}
```

- *Type:* interface{}

---

##### `AssumeRoleWithWebIdentityInput`<sup>Optional</sup> <a name="AssumeRoleWithWebIdentityInput" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentityInput"></a>

```go
func AssumeRoleWithWebIdentityInput() interface{}
```

- *Type:* interface{}

---

##### `CustomCaBundleInput`<sup>Optional</sup> <a name="CustomCaBundleInput" id="@cdktn/provider-aws.provider.AwsProvider.property.customCaBundleInput"></a>

```go
func CustomCaBundleInput() *string
```

- *Type:* *string

---

##### `DefaultTagsInput`<sup>Optional</sup> <a name="DefaultTagsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.defaultTagsInput"></a>

```go
func DefaultTagsInput() interface{}
```

- *Type:* interface{}

---

##### `Ec2MetadataServiceEndpointInput`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointInput"></a>

```go
func Ec2MetadataServiceEndpointInput() *string
```

- *Type:* *string

---

##### `Ec2MetadataServiceEndpointModeInput`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpointModeInput" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointModeInput"></a>

```go
func Ec2MetadataServiceEndpointModeInput() *string
```

- *Type:* *string

---

##### `EndpointsInput`<sup>Optional</sup> <a name="EndpointsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.endpointsInput"></a>

```go
func EndpointsInput() interface{}
```

- *Type:* interface{}

---

##### `ForbiddenAccountIdsInput`<sup>Optional</sup> <a name="ForbiddenAccountIdsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIdsInput"></a>

```go
func ForbiddenAccountIdsInput() *[]*string
```

- *Type:* *[]*string

---

##### `HttpProxyInput`<sup>Optional</sup> <a name="HttpProxyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.httpProxyInput"></a>

```go
func HttpProxyInput() *string
```

- *Type:* *string

---

##### `HttpsProxyInput`<sup>Optional</sup> <a name="HttpsProxyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.httpsProxyInput"></a>

```go
func HttpsProxyInput() *string
```

- *Type:* *string

---

##### `IgnoreTagsInput`<sup>Optional</sup> <a name="IgnoreTagsInput" id="@cdktn/provider-aws.provider.AwsProvider.property.ignoreTagsInput"></a>

```go
func IgnoreTagsInput() interface{}
```

- *Type:* interface{}

---

##### `InsecureInput`<sup>Optional</sup> <a name="InsecureInput" id="@cdktn/provider-aws.provider.AwsProvider.property.insecureInput"></a>

```go
func InsecureInput() interface{}
```

- *Type:* interface{}

---

##### `MaxRetriesInput`<sup>Optional</sup> <a name="MaxRetriesInput" id="@cdktn/provider-aws.provider.AwsProvider.property.maxRetriesInput"></a>

```go
func MaxRetriesInput() *f64
```

- *Type:* *f64

---

##### `NoProxyInput`<sup>Optional</sup> <a name="NoProxyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.noProxyInput"></a>

```go
func NoProxyInput() *string
```

- *Type:* *string

---

##### `ProfileInput`<sup>Optional</sup> <a name="ProfileInput" id="@cdktn/provider-aws.provider.AwsProvider.property.profileInput"></a>

```go
func ProfileInput() *string
```

- *Type:* *string

---

##### `RegionInput`<sup>Optional</sup> <a name="RegionInput" id="@cdktn/provider-aws.provider.AwsProvider.property.regionInput"></a>

```go
func RegionInput() *string
```

- *Type:* *string

---

##### `RetryModeInput`<sup>Optional</sup> <a name="RetryModeInput" id="@cdktn/provider-aws.provider.AwsProvider.property.retryModeInput"></a>

```go
func RetryModeInput() *string
```

- *Type:* *string

---

##### `S3UsEast1RegionalEndpointInput`<sup>Optional</sup> <a name="S3UsEast1RegionalEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpointInput"></a>

```go
func S3UsEast1RegionalEndpointInput() *string
```

- *Type:* *string

---

##### `S3UsePathStyleInput`<sup>Optional</sup> <a name="S3UsePathStyleInput" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyleInput"></a>

```go
func S3UsePathStyleInput() interface{}
```

- *Type:* interface{}

---

##### `SecretKeyInput`<sup>Optional</sup> <a name="SecretKeyInput" id="@cdktn/provider-aws.provider.AwsProvider.property.secretKeyInput"></a>

```go
func SecretKeyInput() *string
```

- *Type:* *string

---

##### `SharedConfigFilesInput`<sup>Optional</sup> <a name="SharedConfigFilesInput" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFilesInput"></a>

```go
func SharedConfigFilesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SharedCredentialsFilesInput`<sup>Optional</sup> <a name="SharedCredentialsFilesInput" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFilesInput"></a>

```go
func SharedCredentialsFilesInput() *[]*string
```

- *Type:* *[]*string

---

##### `SkipCredentialsValidationInput`<sup>Optional</sup> <a name="SkipCredentialsValidationInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidationInput"></a>

```go
func SkipCredentialsValidationInput() interface{}
```

- *Type:* interface{}

---

##### `SkipMetadataApiCheckInput`<sup>Optional</sup> <a name="SkipMetadataApiCheckInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheckInput"></a>

```go
func SkipMetadataApiCheckInput() *string
```

- *Type:* *string

---

##### `SkipRegionValidationInput`<sup>Optional</sup> <a name="SkipRegionValidationInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidationInput"></a>

```go
func SkipRegionValidationInput() interface{}
```

- *Type:* interface{}

---

##### `SkipRequestingAccountIdInput`<sup>Optional</sup> <a name="SkipRequestingAccountIdInput" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountIdInput"></a>

```go
func SkipRequestingAccountIdInput() interface{}
```

- *Type:* interface{}

---

##### `StsRegionInput`<sup>Optional</sup> <a name="StsRegionInput" id="@cdktn/provider-aws.provider.AwsProvider.property.stsRegionInput"></a>

```go
func StsRegionInput() *string
```

- *Type:* *string

---

##### `TagPolicyComplianceInput`<sup>Optional</sup> <a name="TagPolicyComplianceInput" id="@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyComplianceInput"></a>

```go
func TagPolicyComplianceInput() *string
```

- *Type:* *string

---

##### `TokenBucketRateLimiterCapacityInput`<sup>Optional</sup> <a name="TokenBucketRateLimiterCapacityInput" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacityInput"></a>

```go
func TokenBucketRateLimiterCapacityInput() *f64
```

- *Type:* *f64

---

##### `TokenInput`<sup>Optional</sup> <a name="TokenInput" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenInput"></a>

```go
func TokenInput() *string
```

- *Type:* *string

---

##### `UseDualstackEndpointInput`<sup>Optional</sup> <a name="UseDualstackEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpointInput"></a>

```go
func UseDualstackEndpointInput() interface{}
```

- *Type:* interface{}

---

##### `UseFipsEndpointInput`<sup>Optional</sup> <a name="UseFipsEndpointInput" id="@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpointInput"></a>

```go
func UseFipsEndpointInput() interface{}
```

- *Type:* interface{}

---

##### `UserAgentInput`<sup>Optional</sup> <a name="UserAgentInput" id="@cdktn/provider-aws.provider.AwsProvider.property.userAgentInput"></a>

```go
func UserAgentInput() *[]*string
```

- *Type:* *[]*string

---

##### `AccessKey`<sup>Optional</sup> <a name="AccessKey" id="@cdktn/provider-aws.provider.AwsProvider.property.accessKey"></a>

```go
func AccessKey() *string
```

- *Type:* *string

---

##### `AllowedAccountIds`<sup>Optional</sup> <a name="AllowedAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.property.allowedAccountIds"></a>

```go
func AllowedAccountIds() *[]*string
```

- *Type:* *[]*string

---

##### `AssumeRole`<sup>Optional</sup> <a name="AssumeRole" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRole"></a>

```go
func AssumeRole() interface{}
```

- *Type:* interface{}

---

##### `AssumeRoleWithWebIdentity`<sup>Optional</sup> <a name="AssumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProvider.property.assumeRoleWithWebIdentity"></a>

```go
func AssumeRoleWithWebIdentity() interface{}
```

- *Type:* interface{}

---

##### `CustomCaBundle`<sup>Optional</sup> <a name="CustomCaBundle" id="@cdktn/provider-aws.provider.AwsProvider.property.customCaBundle"></a>

```go
func CustomCaBundle() *string
```

- *Type:* *string

---

##### `DefaultTags`<sup>Optional</sup> <a name="DefaultTags" id="@cdktn/provider-aws.provider.AwsProvider.property.defaultTags"></a>

```go
func DefaultTags() interface{}
```

- *Type:* interface{}

---

##### `Ec2MetadataServiceEndpoint`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpoint"></a>

```go
func Ec2MetadataServiceEndpoint() *string
```

- *Type:* *string

---

##### `Ec2MetadataServiceEndpointMode`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpointMode" id="@cdktn/provider-aws.provider.AwsProvider.property.ec2MetadataServiceEndpointMode"></a>

```go
func Ec2MetadataServiceEndpointMode() *string
```

- *Type:* *string

---

##### `Endpoints`<sup>Optional</sup> <a name="Endpoints" id="@cdktn/provider-aws.provider.AwsProvider.property.endpoints"></a>

```go
func Endpoints() interface{}
```

- *Type:* interface{}

---

##### `ForbiddenAccountIds`<sup>Optional</sup> <a name="ForbiddenAccountIds" id="@cdktn/provider-aws.provider.AwsProvider.property.forbiddenAccountIds"></a>

```go
func ForbiddenAccountIds() *[]*string
```

- *Type:* *[]*string

---

##### `HttpProxy`<sup>Optional</sup> <a name="HttpProxy" id="@cdktn/provider-aws.provider.AwsProvider.property.httpProxy"></a>

```go
func HttpProxy() *string
```

- *Type:* *string

---

##### `HttpsProxy`<sup>Optional</sup> <a name="HttpsProxy" id="@cdktn/provider-aws.provider.AwsProvider.property.httpsProxy"></a>

```go
func HttpsProxy() *string
```

- *Type:* *string

---

##### `IgnoreTags`<sup>Optional</sup> <a name="IgnoreTags" id="@cdktn/provider-aws.provider.AwsProvider.property.ignoreTags"></a>

```go
func IgnoreTags() interface{}
```

- *Type:* interface{}

---

##### `Insecure`<sup>Optional</sup> <a name="Insecure" id="@cdktn/provider-aws.provider.AwsProvider.property.insecure"></a>

```go
func Insecure() interface{}
```

- *Type:* interface{}

---

##### `MaxRetries`<sup>Optional</sup> <a name="MaxRetries" id="@cdktn/provider-aws.provider.AwsProvider.property.maxRetries"></a>

```go
func MaxRetries() *f64
```

- *Type:* *f64

---

##### `NoProxy`<sup>Optional</sup> <a name="NoProxy" id="@cdktn/provider-aws.provider.AwsProvider.property.noProxy"></a>

```go
func NoProxy() *string
```

- *Type:* *string

---

##### `Profile`<sup>Optional</sup> <a name="Profile" id="@cdktn/provider-aws.provider.AwsProvider.property.profile"></a>

```go
func Profile() *string
```

- *Type:* *string

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-aws.provider.AwsProvider.property.region"></a>

```go
func Region() *string
```

- *Type:* *string

---

##### `RetryMode`<sup>Optional</sup> <a name="RetryMode" id="@cdktn/provider-aws.provider.AwsProvider.property.retryMode"></a>

```go
func RetryMode() *string
```

- *Type:* *string

---

##### `S3UsEast1RegionalEndpoint`<sup>Optional</sup> <a name="S3UsEast1RegionalEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsEast1RegionalEndpoint"></a>

```go
func S3UsEast1RegionalEndpoint() *string
```

- *Type:* *string

---

##### `S3UsePathStyle`<sup>Optional</sup> <a name="S3UsePathStyle" id="@cdktn/provider-aws.provider.AwsProvider.property.s3UsePathStyle"></a>

```go
func S3UsePathStyle() interface{}
```

- *Type:* interface{}

---

##### `SecretKey`<sup>Optional</sup> <a name="SecretKey" id="@cdktn/provider-aws.provider.AwsProvider.property.secretKey"></a>

```go
func SecretKey() *string
```

- *Type:* *string

---

##### `SharedConfigFiles`<sup>Optional</sup> <a name="SharedConfigFiles" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedConfigFiles"></a>

```go
func SharedConfigFiles() *[]*string
```

- *Type:* *[]*string

---

##### `SharedCredentialsFiles`<sup>Optional</sup> <a name="SharedCredentialsFiles" id="@cdktn/provider-aws.provider.AwsProvider.property.sharedCredentialsFiles"></a>

```go
func SharedCredentialsFiles() *[]*string
```

- *Type:* *[]*string

---

##### `SkipCredentialsValidation`<sup>Optional</sup> <a name="SkipCredentialsValidation" id="@cdktn/provider-aws.provider.AwsProvider.property.skipCredentialsValidation"></a>

```go
func SkipCredentialsValidation() interface{}
```

- *Type:* interface{}

---

##### `SkipMetadataApiCheck`<sup>Optional</sup> <a name="SkipMetadataApiCheck" id="@cdktn/provider-aws.provider.AwsProvider.property.skipMetadataApiCheck"></a>

```go
func SkipMetadataApiCheck() *string
```

- *Type:* *string

---

##### `SkipRegionValidation`<sup>Optional</sup> <a name="SkipRegionValidation" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRegionValidation"></a>

```go
func SkipRegionValidation() interface{}
```

- *Type:* interface{}

---

##### `SkipRequestingAccountId`<sup>Optional</sup> <a name="SkipRequestingAccountId" id="@cdktn/provider-aws.provider.AwsProvider.property.skipRequestingAccountId"></a>

```go
func SkipRequestingAccountId() interface{}
```

- *Type:* interface{}

---

##### `StsRegion`<sup>Optional</sup> <a name="StsRegion" id="@cdktn/provider-aws.provider.AwsProvider.property.stsRegion"></a>

```go
func StsRegion() *string
```

- *Type:* *string

---

##### `TagPolicyCompliance`<sup>Optional</sup> <a name="TagPolicyCompliance" id="@cdktn/provider-aws.provider.AwsProvider.property.tagPolicyCompliance"></a>

```go
func TagPolicyCompliance() *string
```

- *Type:* *string

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-aws.provider.AwsProvider.property.token"></a>

```go
func Token() *string
```

- *Type:* *string

---

##### `TokenBucketRateLimiterCapacity`<sup>Optional</sup> <a name="TokenBucketRateLimiterCapacity" id="@cdktn/provider-aws.provider.AwsProvider.property.tokenBucketRateLimiterCapacity"></a>

```go
func TokenBucketRateLimiterCapacity() *f64
```

- *Type:* *f64

---

##### `UseDualstackEndpoint`<sup>Optional</sup> <a name="UseDualstackEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.useDualstackEndpoint"></a>

```go
func UseDualstackEndpoint() interface{}
```

- *Type:* interface{}

---

##### `UseFipsEndpoint`<sup>Optional</sup> <a name="UseFipsEndpoint" id="@cdktn/provider-aws.provider.AwsProvider.property.useFipsEndpoint"></a>

```go
func UseFipsEndpoint() interface{}
```

- *Type:* interface{}

---

##### `UserAgent`<sup>Optional</sup> <a name="UserAgent" id="@cdktn/provider-aws.provider.AwsProvider.property.userAgent"></a>

```go
func UserAgent() *[]*string
```

- *Type:* *[]*string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProvider.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-aws.provider.AwsProvider.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### AwsProviderAssumeRole <a name="AwsProviderAssumeRole" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/aws/v27/provider"

&provider.AwsProviderAssumeRole {
	Duration: *string,
	ExternalId: *string,
	Policy: *string,
	PolicyArns: *[]*string,
	RoleArn: *string,
	SessionName: *string,
	SourceIdentity: *string,
	Tags: *map[string]*string,
	TransitiveTagKeys: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.duration">Duration</a></code> | <code>*string</code> | The duration, between 15 minutes and 12 hours, of the role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.externalId">ExternalId</a></code> | <code>*string</code> | A unique identifier that might be required when you assume a role in another account. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policy">Policy</a></code> | <code>*string</code> | IAM Policy JSON describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policyArns">PolicyArns</a></code> | <code>*[]*string</code> | Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.roleArn">RoleArn</a></code> | <code>*string</code> | Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sessionName">SessionName</a></code> | <code>*string</code> | An identifier for the assumed role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sourceIdentity">SourceIdentity</a></code> | <code>*string</code> | Source identity specified by the principal assuming the role. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.tags">Tags</a></code> | <code>*map[string]*string</code> | Assume role session tags. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.transitiveTagKeys">TransitiveTagKeys</a></code> | <code>*[]*string</code> | Assume role session tag keys to pass to any subsequent sessions. |

---

##### `Duration`<sup>Optional</sup> <a name="Duration" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.duration"></a>

```go
Duration *string
```

- *Type:* *string

The duration, between 15 minutes and 12 hours, of the role session.

Valid time units are ns, us (or µs), ms, s, h, or m.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#duration | AwsProvider#duration}

---

##### `ExternalId`<sup>Optional</sup> <a name="ExternalId" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.externalId"></a>

```go
ExternalId *string
```

- *Type:* *string

A unique identifier that might be required when you assume a role in another account.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#external_id | AwsProvider#external_id}

---

##### `Policy`<sup>Optional</sup> <a name="Policy" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policy"></a>

```go
Policy *string
```

- *Type:* *string

IAM Policy JSON describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy | AwsProvider#policy}

---

##### `PolicyArns`<sup>Optional</sup> <a name="PolicyArns" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.policyArns"></a>

```go
PolicyArns *[]*string
```

- *Type:* *[]*string

Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy_arns | AwsProvider#policy_arns}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.roleArn"></a>

```go
RoleArn *string
```

- *Type:* *string

Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#role_arn | AwsProvider#role_arn}

---

##### `SessionName`<sup>Optional</sup> <a name="SessionName" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sessionName"></a>

```go
SessionName *string
```

- *Type:* *string

An identifier for the assumed role session.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#session_name | AwsProvider#session_name}

---

##### `SourceIdentity`<sup>Optional</sup> <a name="SourceIdentity" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.sourceIdentity"></a>

```go
SourceIdentity *string
```

- *Type:* *string

Source identity specified by the principal assuming the role.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#source_identity | AwsProvider#source_identity}

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.tags"></a>

```go
Tags *map[string]*string
```

- *Type:* *map[string]*string

Assume role session tags.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tags | AwsProvider#tags}

---

##### `TransitiveTagKeys`<sup>Optional</sup> <a name="TransitiveTagKeys" id="@cdktn/provider-aws.provider.AwsProviderAssumeRole.property.transitiveTagKeys"></a>

```go
TransitiveTagKeys *[]*string
```

- *Type:* *[]*string

Assume role session tag keys to pass to any subsequent sessions.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transitive_tag_keys | AwsProvider#transitive_tag_keys}

---

### AwsProviderAssumeRoleWithWebIdentity <a name="AwsProviderAssumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/aws/v27/provider"

&provider.AwsProviderAssumeRoleWithWebIdentity {
	Duration: *string,
	Policy: *string,
	PolicyArns: *[]*string,
	RoleArn: *string,
	SessionName: *string,
	WebIdentityToken: *string,
	WebIdentityTokenFile: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.duration">Duration</a></code> | <code>*string</code> | The duration, between 15 minutes and 12 hours, of the role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policy">Policy</a></code> | <code>*string</code> | IAM Policy JSON describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policyArns">PolicyArns</a></code> | <code>*[]*string</code> | Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.roleArn">RoleArn</a></code> | <code>*string</code> | Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.sessionName">SessionName</a></code> | <code>*string</code> | An identifier for the assumed role session. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityToken">WebIdentityToken</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token \| AwsProvider#web_identity_token}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityTokenFile">WebIdentityTokenFile</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token_file \| AwsProvider#web_identity_token_file}. |

---

##### `Duration`<sup>Optional</sup> <a name="Duration" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.duration"></a>

```go
Duration *string
```

- *Type:* *string

The duration, between 15 minutes and 12 hours, of the role session.

Valid time units are ns, us (or µs), ms, s, h, or m.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#duration | AwsProvider#duration}

---

##### `Policy`<sup>Optional</sup> <a name="Policy" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policy"></a>

```go
Policy *string
```

- *Type:* *string

IAM Policy JSON describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy | AwsProvider#policy}

---

##### `PolicyArns`<sup>Optional</sup> <a name="PolicyArns" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.policyArns"></a>

```go
PolicyArns *[]*string
```

- *Type:* *[]*string

Amazon Resource Names (ARNs) of IAM Policies describing further restricting permissions for the IAM Role being assumed.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#policy_arns | AwsProvider#policy_arns}

---

##### `RoleArn`<sup>Optional</sup> <a name="RoleArn" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.roleArn"></a>

```go
RoleArn *string
```

- *Type:* *string

Amazon Resource Name (ARN) of an IAM Role to assume prior to making API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#role_arn | AwsProvider#role_arn}

---

##### `SessionName`<sup>Optional</sup> <a name="SessionName" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.sessionName"></a>

```go
SessionName *string
```

- *Type:* *string

An identifier for the assumed role session.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#session_name | AwsProvider#session_name}

---

##### `WebIdentityToken`<sup>Optional</sup> <a name="WebIdentityToken" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityToken"></a>

```go
WebIdentityToken *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token | AwsProvider#web_identity_token}.

---

##### `WebIdentityTokenFile`<sup>Optional</sup> <a name="WebIdentityTokenFile" id="@cdktn/provider-aws.provider.AwsProviderAssumeRoleWithWebIdentity.property.webIdentityTokenFile"></a>

```go
WebIdentityTokenFile *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#web_identity_token_file | AwsProvider#web_identity_token_file}.

---

### AwsProviderConfig <a name="AwsProviderConfig" id="@cdktn/provider-aws.provider.AwsProviderConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/aws/v27/provider"

&provider.AwsProviderConfig {
	AccessKey: *string,
	Alias: *string,
	AllowedAccountIds: *[]*string,
	AssumeRole: interface{},
	AssumeRoleWithWebIdentity: interface{},
	CustomCaBundle: *string,
	DefaultTags: interface{},
	Ec2MetadataServiceEndpoint: *string,
	Ec2MetadataServiceEndpointMode: *string,
	Endpoints: interface{},
	ForbiddenAccountIds: *[]*string,
	HttpProxy: *string,
	HttpsProxy: *string,
	IgnoreTags: interface{},
	Insecure: interface{},
	MaxRetries: *f64,
	NoProxy: *string,
	Profile: *string,
	Region: *string,
	RetryMode: *string,
	S3UsEast1RegionalEndpoint: *string,
	S3UsePathStyle: interface{},
	SecretKey: *string,
	SharedConfigFiles: *[]*string,
	SharedCredentialsFiles: *[]*string,
	SkipCredentialsValidation: interface{},
	SkipMetadataApiCheck: *string,
	SkipRegionValidation: interface{},
	SkipRequestingAccountId: interface{},
	StsRegion: *string,
	TagPolicyCompliance: *string,
	Token: *string,
	TokenBucketRateLimiterCapacity: *f64,
	UseDualstackEndpoint: interface{},
	UseFipsEndpoint: interface{},
	UserAgent: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.accessKey">AccessKey</a></code> | <code>*string</code> | The access key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.alias">Alias</a></code> | <code>*string</code> | Alias name. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.allowedAccountIds">AllowedAccountIds</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#allowed_account_ids \| AwsProvider#allowed_account_ids}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRole">AssumeRole</a></code> | <code>interface{}</code> | assume_role block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRoleWithWebIdentity">AssumeRoleWithWebIdentity</a></code> | <code>interface{}</code> | assume_role_with_web_identity block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.customCaBundle">CustomCaBundle</a></code> | <code>*string</code> | File containing custom root and intermediate certificates. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.defaultTags">DefaultTags</a></code> | <code>interface{}</code> | default_tags block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpoint">Ec2MetadataServiceEndpoint</a></code> | <code>*string</code> | Address of the EC2 metadata service endpoint to use. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT` environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpointMode">Ec2MetadataServiceEndpointMode</a></code> | <code>*string</code> | Protocol to use with EC2 metadata service endpoint.Valid values are `IPv4` and `IPv6`. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE` environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.endpoints">Endpoints</a></code> | <code>interface{}</code> | endpoints block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.forbiddenAccountIds">ForbiddenAccountIds</a></code> | <code>*[]*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#forbidden_account_ids \| AwsProvider#forbidden_account_ids}. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.httpProxy">HttpProxy</a></code> | <code>*string</code> | URL of a proxy to use for HTTP requests when accessing the AWS API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.httpsProxy">HttpsProxy</a></code> | <code>*string</code> | URL of a proxy to use for HTTPS requests when accessing the AWS API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.ignoreTags">IgnoreTags</a></code> | <code>interface{}</code> | ignore_tags block. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.insecure">Insecure</a></code> | <code>interface{}</code> | Explicitly allow the provider to perform "insecure" SSL requests. If omitted, default value is `false`. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.maxRetries">MaxRetries</a></code> | <code>*f64</code> | The maximum number of times an AWS API request is being executed. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.noProxy">NoProxy</a></code> | <code>*string</code> | Comma-separated list of hosts that should not use HTTP or HTTPS proxies. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.profile">Profile</a></code> | <code>*string</code> | The profile for API operations. If not set, the default profile created with `aws configure` will be used. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.region">Region</a></code> | <code>*string</code> | The region where AWS operations will take place. Examples are us-east-1, us-west-2, etc. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.retryMode">RetryMode</a></code> | <code>*string</code> | Specifies how retries are attempted. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsEast1RegionalEndpoint">S3UsEast1RegionalEndpoint</a></code> | <code>*string</code> | Specifies whether S3 API calls in the `us-east-1` region use the legacy global endpoint or a regional endpoint. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsePathStyle">S3UsePathStyle</a></code> | <code>interface{}</code> | Set this to true to enable the request to use path-style addressing, i.e., https://s3.amazonaws.com/BUCKET/KEY. By default, the S3 client will use virtual hosted bucket addressing when possible (https://BUCKET.s3.amazonaws.com/KEY). Specific to the Amazon S3 service. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.secretKey">SecretKey</a></code> | <code>*string</code> | The secret key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedConfigFiles">SharedConfigFiles</a></code> | <code>*[]*string</code> | List of paths to shared config files. If not set, defaults to [~/.aws/config]. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedCredentialsFiles">SharedCredentialsFiles</a></code> | <code>*[]*string</code> | List of paths to shared credentials files. If not set, defaults to [~/.aws/credentials]. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipCredentialsValidation">SkipCredentialsValidation</a></code> | <code>interface{}</code> | Skip the credentials validation via STS API. Used for AWS API implementations that do not have STS available/implemented. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipMetadataApiCheck">SkipMetadataApiCheck</a></code> | <code>*string</code> | Skip the AWS Metadata API check. Used for AWS API implementations that do not have a metadata api endpoint. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRegionValidation">SkipRegionValidation</a></code> | <code>interface{}</code> | Skip static validation of region name. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRequestingAccountId">SkipRequestingAccountId</a></code> | <code>interface{}</code> | Skip requesting the account ID. Used for AWS API implementations that do not have IAM/STS API and/or metadata API. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.stsRegion">StsRegion</a></code> | <code>*string</code> | The region where AWS STS operations will take place. Examples are us-east-1 and us-west-2. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.tagPolicyCompliance">TagPolicyCompliance</a></code> | <code>*string</code> | The severity with which to enforce organizational tagging policies on resources managed by this provider instance. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.token">Token</a></code> | <code>*string</code> | session token. A session token is only required if you are using temporary security credentials. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.tokenBucketRateLimiterCapacity">TokenBucketRateLimiterCapacity</a></code> | <code>*f64</code> | The capacity of the AWS SDK's token bucket rate limiter. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.useDualstackEndpoint">UseDualstackEndpoint</a></code> | <code>interface{}</code> | Resolve an endpoint with DualStack capability. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.useFipsEndpoint">UseFipsEndpoint</a></code> | <code>interface{}</code> | Resolve an endpoint with FIPS capability. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderConfig.property.userAgent">UserAgent</a></code> | <code>*[]*string</code> | Product details to append to the User-Agent string sent in all AWS API calls. |

---

##### `AccessKey`<sup>Optional</sup> <a name="AccessKey" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.accessKey"></a>

```go
AccessKey *string
```

- *Type:* *string

The access key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#access_key | AwsProvider#access_key}

---

##### `Alias`<sup>Optional</sup> <a name="Alias" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.alias"></a>

```go
Alias *string
```

- *Type:* *string

Alias name.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#alias | AwsProvider#alias}

---

##### `AllowedAccountIds`<sup>Optional</sup> <a name="AllowedAccountIds" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.allowedAccountIds"></a>

```go
AllowedAccountIds *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#allowed_account_ids | AwsProvider#allowed_account_ids}.

---

##### `AssumeRole`<sup>Optional</sup> <a name="AssumeRole" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRole"></a>

```go
AssumeRole interface{}
```

- *Type:* interface{}

assume_role block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#assume_role | AwsProvider#assume_role}

---

##### `AssumeRoleWithWebIdentity`<sup>Optional</sup> <a name="AssumeRoleWithWebIdentity" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.assumeRoleWithWebIdentity"></a>

```go
AssumeRoleWithWebIdentity interface{}
```

- *Type:* interface{}

assume_role_with_web_identity block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#assume_role_with_web_identity | AwsProvider#assume_role_with_web_identity}

---

##### `CustomCaBundle`<sup>Optional</sup> <a name="CustomCaBundle" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.customCaBundle"></a>

```go
CustomCaBundle *string
```

- *Type:* *string

File containing custom root and intermediate certificates.

Can also be configured using the `AWS_CA_BUNDLE` environment variable. (Setting `ca_bundle` in the shared config file is not supported.)

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#custom_ca_bundle | AwsProvider#custom_ca_bundle}

---

##### `DefaultTags`<sup>Optional</sup> <a name="DefaultTags" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.defaultTags"></a>

```go
DefaultTags interface{}
```

- *Type:* interface{}

default_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#default_tags | AwsProvider#default_tags}

---

##### `Ec2MetadataServiceEndpoint`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpoint"></a>

```go
Ec2MetadataServiceEndpoint *string
```

- *Type:* *string

Address of the EC2 metadata service endpoint to use. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2_metadata_service_endpoint | AwsProvider#ec2_metadata_service_endpoint}

---

##### `Ec2MetadataServiceEndpointMode`<sup>Optional</sup> <a name="Ec2MetadataServiceEndpointMode" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ec2MetadataServiceEndpointMode"></a>

```go
Ec2MetadataServiceEndpointMode *string
```

- *Type:* *string

Protocol to use with EC2 metadata service endpoint.Valid values are `IPv4` and `IPv6`. Can also be configured using the `AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2_metadata_service_endpoint_mode | AwsProvider#ec2_metadata_service_endpoint_mode}

---

##### `Endpoints`<sup>Optional</sup> <a name="Endpoints" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.endpoints"></a>

```go
Endpoints interface{}
```

- *Type:* interface{}

endpoints block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#endpoints | AwsProvider#endpoints}

---

##### `ForbiddenAccountIds`<sup>Optional</sup> <a name="ForbiddenAccountIds" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.forbiddenAccountIds"></a>

```go
ForbiddenAccountIds *[]*string
```

- *Type:* *[]*string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#forbidden_account_ids | AwsProvider#forbidden_account_ids}.

---

##### `HttpProxy`<sup>Optional</sup> <a name="HttpProxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.httpProxy"></a>

```go
HttpProxy *string
```

- *Type:* *string

URL of a proxy to use for HTTP requests when accessing the AWS API.

Can also be set using the `HTTP_PROXY` or `http_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#http_proxy | AwsProvider#http_proxy}

---

##### `HttpsProxy`<sup>Optional</sup> <a name="HttpsProxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.httpsProxy"></a>

```go
HttpsProxy *string
```

- *Type:* *string

URL of a proxy to use for HTTPS requests when accessing the AWS API.

Can also be set using the `HTTPS_PROXY` or `https_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#https_proxy | AwsProvider#https_proxy}

---

##### `IgnoreTags`<sup>Optional</sup> <a name="IgnoreTags" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.ignoreTags"></a>

```go
IgnoreTags interface{}
```

- *Type:* interface{}

ignore_tags block.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ignore_tags | AwsProvider#ignore_tags}

---

##### `Insecure`<sup>Optional</sup> <a name="Insecure" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.insecure"></a>

```go
Insecure interface{}
```

- *Type:* interface{}

Explicitly allow the provider to perform "insecure" SSL requests. If omitted, default value is `false`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#insecure | AwsProvider#insecure}

---

##### `MaxRetries`<sup>Optional</sup> <a name="MaxRetries" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.maxRetries"></a>

```go
MaxRetries *f64
```

- *Type:* *f64

The maximum number of times an AWS API request is being executed.

If the API request still fails, an error is
thrown.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#max_retries | AwsProvider#max_retries}

---

##### `NoProxy`<sup>Optional</sup> <a name="NoProxy" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.noProxy"></a>

```go
NoProxy *string
```

- *Type:* *string

Comma-separated list of hosts that should not use HTTP or HTTPS proxies.

Can also be set using the `NO_PROXY` or `no_proxy` environment variables.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#no_proxy | AwsProvider#no_proxy}

---

##### `Profile`<sup>Optional</sup> <a name="Profile" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.profile"></a>

```go
Profile *string
```

- *Type:* *string

The profile for API operations. If not set, the default profile created with `aws configure` will be used.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#profile | AwsProvider#profile}

---

##### `Region`<sup>Optional</sup> <a name="Region" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.region"></a>

```go
Region *string
```

- *Type:* *string

The region where AWS operations will take place. Examples are us-east-1, us-west-2, etc.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#region | AwsProvider#region}

---

##### `RetryMode`<sup>Optional</sup> <a name="RetryMode" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.retryMode"></a>

```go
RetryMode *string
```

- *Type:* *string

Specifies how retries are attempted.

Valid values are `standard` and `adaptive`. Can also be configured using the `AWS_RETRY_MODE` environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#retry_mode | AwsProvider#retry_mode}

---

##### `S3UsEast1RegionalEndpoint`<sup>Optional</sup> <a name="S3UsEast1RegionalEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsEast1RegionalEndpoint"></a>

```go
S3UsEast1RegionalEndpoint *string
```

- *Type:* *string

Specifies whether S3 API calls in the `us-east-1` region use the legacy global endpoint or a regional endpoint.

Valid values are `legacy` or `regional`. Can also be configured using the `AWS_S3_US_EAST_1_REGIONAL_ENDPOINT` environment variable or the `s3_us_east_1_regional_endpoint` shared config file parameter

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3_us_east_1_regional_endpoint | AwsProvider#s3_us_east_1_regional_endpoint}

---

##### `S3UsePathStyle`<sup>Optional</sup> <a name="S3UsePathStyle" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.s3UsePathStyle"></a>

```go
S3UsePathStyle interface{}
```

- *Type:* interface{}

Set this to true to enable the request to use path-style addressing, i.e., https://s3.amazonaws.com/BUCKET/KEY. By default, the S3 client will use virtual hosted bucket addressing when possible (https://BUCKET.s3.amazonaws.com/KEY). Specific to the Amazon S3 service.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3_use_path_style | AwsProvider#s3_use_path_style}

---

##### `SecretKey`<sup>Optional</sup> <a name="SecretKey" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.secretKey"></a>

```go
SecretKey *string
```

- *Type:* *string

The secret key for API operations. You can retrieve this from the 'Security & Credentials' section of the AWS console.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#secret_key | AwsProvider#secret_key}

---

##### `SharedConfigFiles`<sup>Optional</sup> <a name="SharedConfigFiles" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedConfigFiles"></a>

```go
SharedConfigFiles *[]*string
```

- *Type:* *[]*string

List of paths to shared config files. If not set, defaults to [~/.aws/config].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shared_config_files | AwsProvider#shared_config_files}

---

##### `SharedCredentialsFiles`<sup>Optional</sup> <a name="SharedCredentialsFiles" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.sharedCredentialsFiles"></a>

```go
SharedCredentialsFiles *[]*string
```

- *Type:* *[]*string

List of paths to shared credentials files. If not set, defaults to [~/.aws/credentials].

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shared_credentials_files | AwsProvider#shared_credentials_files}

---

##### `SkipCredentialsValidation`<sup>Optional</sup> <a name="SkipCredentialsValidation" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipCredentialsValidation"></a>

```go
SkipCredentialsValidation interface{}
```

- *Type:* interface{}

Skip the credentials validation via STS API. Used for AWS API implementations that do not have STS available/implemented.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_credentials_validation | AwsProvider#skip_credentials_validation}

---

##### `SkipMetadataApiCheck`<sup>Optional</sup> <a name="SkipMetadataApiCheck" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipMetadataApiCheck"></a>

```go
SkipMetadataApiCheck *string
```

- *Type:* *string

Skip the AWS Metadata API check. Used for AWS API implementations that do not have a metadata api endpoint.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_metadata_api_check | AwsProvider#skip_metadata_api_check}

---

##### `SkipRegionValidation`<sup>Optional</sup> <a name="SkipRegionValidation" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRegionValidation"></a>

```go
SkipRegionValidation interface{}
```

- *Type:* interface{}

Skip static validation of region name.

Used by users of alternative AWS-like APIs or users w/ access to regions that are not public (yet).

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_region_validation | AwsProvider#skip_region_validation}

---

##### `SkipRequestingAccountId`<sup>Optional</sup> <a name="SkipRequestingAccountId" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.skipRequestingAccountId"></a>

```go
SkipRequestingAccountId interface{}
```

- *Type:* interface{}

Skip requesting the account ID. Used for AWS API implementations that do not have IAM/STS API and/or metadata API.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#skip_requesting_account_id | AwsProvider#skip_requesting_account_id}

---

##### `StsRegion`<sup>Optional</sup> <a name="StsRegion" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.stsRegion"></a>

```go
StsRegion *string
```

- *Type:* *string

The region where AWS STS operations will take place. Examples are us-east-1 and us-west-2.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sts_region | AwsProvider#sts_region}

---

##### `TagPolicyCompliance`<sup>Optional</sup> <a name="TagPolicyCompliance" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.tagPolicyCompliance"></a>

```go
TagPolicyCompliance *string
```

- *Type:* *string

The severity with which to enforce organizational tagging policies on resources managed by this provider instance.

At this time this only includes compliance with required tag keys by resource type. Valid values are "error", "warning", and "disabled". When unset or "disabled", tag policy compliance will not be enforced by the provider. Can also be configured with the TF_AWS_TAG_POLICY_COMPLIANCE environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tag_policy_compliance | AwsProvider#tag_policy_compliance}

---

##### `Token`<sup>Optional</sup> <a name="Token" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.token"></a>

```go
Token *string
```

- *Type:* *string

session token. A session token is only required if you are using temporary security credentials.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#token | AwsProvider#token}

---

##### `TokenBucketRateLimiterCapacity`<sup>Optional</sup> <a name="TokenBucketRateLimiterCapacity" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.tokenBucketRateLimiterCapacity"></a>

```go
TokenBucketRateLimiterCapacity *f64
```

- *Type:* *f64

The capacity of the AWS SDK's token bucket rate limiter.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#token_bucket_rate_limiter_capacity | AwsProvider#token_bucket_rate_limiter_capacity}

---

##### `UseDualstackEndpoint`<sup>Optional</sup> <a name="UseDualstackEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.useDualstackEndpoint"></a>

```go
UseDualstackEndpoint interface{}
```

- *Type:* interface{}

Resolve an endpoint with DualStack capability.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#use_dualstack_endpoint | AwsProvider#use_dualstack_endpoint}

---

##### `UseFipsEndpoint`<sup>Optional</sup> <a name="UseFipsEndpoint" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.useFipsEndpoint"></a>

```go
UseFipsEndpoint interface{}
```

- *Type:* interface{}

Resolve an endpoint with FIPS capability.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#use_fips_endpoint | AwsProvider#use_fips_endpoint}

---

##### `UserAgent`<sup>Optional</sup> <a name="UserAgent" id="@cdktn/provider-aws.provider.AwsProviderConfig.property.userAgent"></a>

```go
UserAgent *[]*string
```

- *Type:* *[]*string

Product details to append to the User-Agent string sent in all AWS API calls.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#user_agent | AwsProvider#user_agent}

---

### AwsProviderDefaultTags <a name="AwsProviderDefaultTags" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/aws/v27/provider"

&provider.AwsProviderDefaultTags {
	Tags: *map[string]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderDefaultTags.property.tags">Tags</a></code> | <code>*map[string]*string</code> | Resource tags to default across all resources. Can also be configured with environment variables like `TF_AWS_DEFAULT_TAGS_<tag_name>`. |

---

##### `Tags`<sup>Optional</sup> <a name="Tags" id="@cdktn/provider-aws.provider.AwsProviderDefaultTags.property.tags"></a>

```go
Tags *map[string]*string
```

- *Type:* *map[string]*string

Resource tags to default across all resources. Can also be configured with environment variables like `TF_AWS_DEFAULT_TAGS_<tag_name>`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#tags | AwsProvider#tags}

---

### AwsProviderEndpoints <a name="AwsProviderEndpoints" id="@cdktn/provider-aws.provider.AwsProviderEndpoints"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/aws/v27/provider"

&provider.AwsProviderEndpoints {
	Accessanalyzer: *string,
	Account: *string,
	Accountaccess: *string,
	Acm: *string,
	Acmpca: *string,
	Agentregistry: *string,
	Amg: *string,
	Amp: *string,
	Amplify: *string,
	Apigateway: *string,
	Apigatewayv2: *string,
	Appautoscaling: *string,
	Appconfig: *string,
	Appfabric: *string,
	Appflow: *string,
	Appintegrations: *string,
	Appintegrationsservice: *string,
	Applicationautoscaling: *string,
	Applicationinsights: *string,
	Applicationsignals: *string,
	Appmesh: *string,
	Appregistry: *string,
	Apprunner: *string,
	Appstream: *string,
	Appsync: *string,
	Arcregionswitch: *string,
	Arczonalshift: *string,
	Athena: *string,
	Auditmanager: *string,
	Autoscaling: *string,
	Autoscalingplans: *string,
	Backup: *string,
	Batch: *string,
	Bcmdataexports: *string,
	Beanstalk: *string,
	Bedrock: *string,
	Bedrockagent: *string,
	Bedrockagentcore: *string,
	Bedrockdataautomation: *string,
	Bedrockruntime: *string,
	Billing: *string,
	Budgets: *string,
	Ce: *string,
	Chatbot: *string,
	Chime: *string,
	Chimesdkmediapipelines: *string,
	Chimesdkvoice: *string,
	Cleanrooms: *string,
	Cloud9: *string,
	Cloudcontrol: *string,
	Cloudcontrolapi: *string,
	Cloudformation: *string,
	Cloudfront: *string,
	Cloudfrontkeyvaluestore: *string,
	Cloudhsm: *string,
	Cloudhsmv2: *string,
	Cloudsearch: *string,
	Cloudtrail: *string,
	Cloudwatch: *string,
	Cloudwatchevents: *string,
	Cloudwatchevidently: *string,
	Cloudwatchlog: *string,
	Cloudwatchlogs: *string,
	Cloudwatchobservabilityaccessmanager: *string,
	Cloudwatchomni: *string,
	Cloudwatchrum: *string,
	Codeartifact: *string,
	Codebuild: *string,
	Codecatalyst: *string,
	Codecommit: *string,
	Codeconnections: *string,
	Codedeploy: *string,
	Codeguruprofiler: *string,
	Codegurureviewer: *string,
	Codepipeline: *string,
	Codestarconnections: *string,
	Codestarnotifications: *string,
	Cognitoidentity: *string,
	Cognitoidentityprovider: *string,
	Cognitoidp: *string,
	Comprehend: *string,
	Computeoptimizer: *string,
	Config: *string,
	Configservice: *string,
	Connect: *string,
	Connectcases: *string,
	Continuum: *string,
	Controltower: *string,
	Costandusagereportservice: *string,
	Costexplorer: *string,
	Costoptimizationhub: *string,
	Cur: *string,
	Customerprofiles: *string,
	Databasemigration: *string,
	Databasemigrationservice: *string,
	Databrew: *string,
	Dataexchange: *string,
	Datapipeline: *string,
	Datasync: *string,
	Datazone: *string,
	Dax: *string,
	Deploy: *string,
	Detective: *string,
	Devicefarm: *string,
	Devopsagent: *string,
	Devopsguru: *string,
	Directconnect: *string,
	Directoryservice: *string,
	Directoryservicedata: *string,
	Dlm: *string,
	Dms: *string,
	Docdb: *string,
	Docdbelastic: *string,
	Drs: *string,
	Ds: *string,
	Dsql: *string,
	Dynamodb: *string,
	Ec2: *string,
	Ecr: *string,
	Ecrpublic: *string,
	Ecs: *string,
	Efs: *string,
	Eks: *string,
	Elasticache: *string,
	Elasticbeanstalk: *string,
	Elasticloadbalancing: *string,
	Elasticloadbalancingv2: *string,
	Elasticsearch: *string,
	Elasticsearchservice: *string,
	Elastictranscoder: *string,
	Elb: *string,
	Elbv2: *string,
	Emr: *string,
	Emrcontainers: *string,
	Emrserverless: *string,
	Es: *string,
	Eventbridge: *string,
	Eventbridgev2: *string,
	Events: *string,
	Evidently: *string,
	Evs: *string,
	Finspace: *string,
	Firehose: *string,
	Fis: *string,
	Fms: *string,
	Fsx: *string,
	Gamelift: *string,
	Glacier: *string,
	Globalaccelerator: *string,
	Glue: *string,
	Gluedatabrew: *string,
	Grafana: *string,
	Greengrass: *string,
	Groundstation: *string,
	Guardduty: *string,
	Healthlake: *string,
	Iam: *string,
	Identitystore: *string,
	Imagebuilder: *string,
	Inspector: *string,
	Inspector2: *string,
	Inspectorv2: *string,
	Interconnect: *string,
	Internetmonitor: *string,
	Invoicing: *string,
	Iot: *string,
	Ivs: *string,
	Ivschat: *string,
	Kafka: *string,
	Kafkaconnect: *string,
	Kendra: *string,
	Keyspaces: *string,
	Kinesis: *string,
	Kinesisanalytics: *string,
	Kinesisanalyticsv2: *string,
	Kinesisvideo: *string,
	Kms: *string,
	Lakeformation: *string,
	Lambda: *string,
	Lambdacore: *string,
	Lambdamicrovms: *string,
	Lambdaweb: *string,
	Launchwizard: *string,
	Lex: *string,
	Lexmodelbuilding: *string,
	Lexmodelbuildingservice: *string,
	Lexmodels: *string,
	Lexmodelsv2: *string,
	Lexv2Models: *string,
	Licensemanager: *string,
	Lightsail: *string,
	Location: *string,
	Locationservice: *string,
	Logs: *string,
	M2: *string,
	Macie2: *string,
	Mailmanager: *string,
	Managedgrafana: *string,
	Mediaconnect: *string,
	Mediaconvert: *string,
	Medialive: *string,
	Mediapackage: *string,
	Mediapackagev2: *string,
	Mediapackagevod: *string,
	Mediastore: *string,
	Memorydb: *string,
	Mgn: *string,
	Mpa: *string,
	Mq: *string,
	Msk: *string,
	Mwaa: *string,
	Mwaaserverless: *string,
	Neptune: *string,
	Neptunegraph: *string,
	Networkfirewall: *string,
	Networkflowmonitor: *string,
	Networkmanager: *string,
	Networkmonitor: *string,
	Networksecuritymanager: *string,
	Notifications: *string,
	Notificationscontacts: *string,
	Oam: *string,
	Observabilityadmin: *string,
	Odb: *string,
	Opensearch: *string,
	Opensearchingestion: *string,
	Opensearchserverless: *string,
	Opensearchservice: *string,
	Organizations: *string,
	Osis: *string,
	Outposts: *string,
	Paymentcryptography: *string,
	Pcaconnectorad: *string,
	Pcs: *string,
	Pinpoint: *string,
	Pinpointsmsvoicev2: *string,
	Pipes: *string,
	Polly: *string,
	Pricing: *string,
	Pricingplanmanager: *string,
	Prometheus: *string,
	Prometheusservice: *string,
	Qbusiness: *string,
	Qldb: *string,
	Quicksight: *string,
	Ram: *string,
	Rbin: *string,
	Rds: *string,
	Rdsdata: *string,
	Rdsdataservice: *string,
	Recyclebin: *string,
	Redshift: *string,
	Redshiftdata: *string,
	Redshiftdataapiservice: *string,
	Redshiftserverless: *string,
	Rekognition: *string,
	Resiliencehub: *string,
	Resiliencehubv2: *string,
	Resourceexplorer2: *string,
	Resourcegroups: *string,
	Resourcegroupstagging: *string,
	Resourcegroupstaggingapi: *string,
	Rolesanywhere: *string,
	Route53: *string,
	Route53Domains: *string,
	Route53Profiles: *string,
	Route53Recoverycontrolconfig: *string,
	Route53Recoveryreadiness: *string,
	Route53Resolver: *string,
	Rum: *string,
	S3: *string,
	S3Api: *string,
	S3Control: *string,
	S3Files: *string,
	S3Outposts: *string,
	S3Tables: *string,
	S3Vectors: *string,
	Sagemaker: *string,
	Savingsplans: *string,
	Scheduler: *string,
	Schemas: *string,
	Secretsmanager: *string,
	Securityhub: *string,
	Securityir: *string,
	Securitylake: *string,
	Serverlessapplicationrepository: *string,
	Serverlessapprepo: *string,
	Serverlessrepo: *string,
	Servicecatalog: *string,
	Servicecatalogappregistry: *string,
	Servicediscovery: *string,
	Servicequotas: *string,
	Ses: *string,
	Sesv2: *string,
	Sfn: *string,
	Shield: *string,
	Signer: *string,
	Sns: *string,
	Sqs: *string,
	Ssm: *string,
	Ssmcontacts: *string,
	Ssmincidents: *string,
	Ssmquicksetup: *string,
	Ssmsap: *string,
	Sso: *string,
	Ssoadmin: *string,
	Stepfunctions: *string,
	Storagegateway: *string,
	Sts: *string,
	Swf: *string,
	Synthetics: *string,
	Taxsettings: *string,
	Timestreaminfluxdb: *string,
	Timestreamquery: *string,
	Timestreamwrite: *string,
	Transcribe: *string,
	Transcribeservice: *string,
	Transfer: *string,
	Uxc: *string,
	Verifiedpermissions: *string,
	Vpclattice: *string,
	Waf: *string,
	Wafregional: *string,
	Wafv2: *string,
	Wellarchitected: *string,
	Workmail: *string,
	Workspaces: *string,
	Workspacesweb: *string,
	Xray: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accessanalyzer">Accessanalyzer</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.account">Account</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accountaccess">Accountaccess</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acm">Acm</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acmpca">Acmpca</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.agentregistry">Agentregistry</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amg">Amg</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amp">Amp</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amplify">Amplify</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigateway">Apigateway</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigatewayv2">Apigatewayv2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appautoscaling">Appautoscaling</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appconfig">Appconfig</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appfabric">Appfabric</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appflow">Appflow</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrations">Appintegrations</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrationsservice">Appintegrationsservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationautoscaling">Applicationautoscaling</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationinsights">Applicationinsights</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationsignals">Applicationsignals</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appmesh">Appmesh</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appregistry">Appregistry</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apprunner">Apprunner</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appstream">Appstream</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appsync">Appsync</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arcregionswitch">Arcregionswitch</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arczonalshift">Arczonalshift</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.athena">Athena</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.auditmanager">Auditmanager</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscaling">Autoscaling</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscalingplans">Autoscalingplans</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.backup">Backup</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.batch">Batch</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bcmdataexports">Bcmdataexports</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.beanstalk">Beanstalk</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrock">Bedrock</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagent">Bedrockagent</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagentcore">Bedrockagentcore</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockdataautomation">Bedrockdataautomation</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockruntime">Bedrockruntime</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.billing">Billing</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.budgets">Budgets</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ce">Ce</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chatbot">Chatbot</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chime">Chime</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkmediapipelines">Chimesdkmediapipelines</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkvoice">Chimesdkvoice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cleanrooms">Cleanrooms</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloud9">Cloud9</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrol">Cloudcontrol</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrolapi">Cloudcontrolapi</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudformation">Cloudformation</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfront">Cloudfront</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfrontkeyvaluestore">Cloudfrontkeyvaluestore</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsm">Cloudhsm</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsmv2">Cloudhsmv2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudsearch">Cloudsearch</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudtrail">Cloudtrail</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatch">Cloudwatch</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevents">Cloudwatchevents</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevidently">Cloudwatchevidently</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlog">Cloudwatchlog</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlogs">Cloudwatchlogs</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchobservabilityaccessmanager">Cloudwatchobservabilityaccessmanager</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchomni">Cloudwatchomni</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchrum">Cloudwatchrum</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeartifact">Codeartifact</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codebuild">Codebuild</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecatalyst">Codecatalyst</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecommit">Codecommit</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeconnections">Codeconnections</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codedeploy">Codedeploy</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeguruprofiler">Codeguruprofiler</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codegurureviewer">Codegurureviewer</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codepipeline">Codepipeline</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarconnections">Codestarconnections</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarnotifications">Codestarnotifications</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentity">Cognitoidentity</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentityprovider">Cognitoidentityprovider</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidp">Cognitoidp</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.comprehend">Comprehend</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.computeoptimizer">Computeoptimizer</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.config">Config</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.configservice">Configservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connect">Connect</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connectcases">Connectcases</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.continuum">Continuum</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.controltower">Controltower</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costandusagereportservice">Costandusagereportservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costexplorer">Costexplorer</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costoptimizationhub">Costoptimizationhub</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cur">Cur</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.customerprofiles">Customerprofiles</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigration">Databasemigration</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigrationservice">Databasemigrationservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databrew">Databrew</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dataexchange">Dataexchange</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datapipeline">Datapipeline</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datasync">Datasync</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datazone">Datazone</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dax">Dax</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.deploy">Deploy</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.detective">Detective</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devicefarm">Devicefarm</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsagent">Devopsagent</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsguru">Devopsguru</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directconnect">Directconnect</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservice">Directoryservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservicedata">Directoryservicedata</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dlm">Dlm</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dms">Dms</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdb">Docdb</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdbelastic">Docdbelastic</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.drs">Drs</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ds">Ds</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dsql">Dsql</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dynamodb">Dynamodb</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ec2">Ec2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecr">Ecr</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecrpublic">Ecrpublic</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecs">Ecs</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.efs">Efs</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eks">Eks</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticache">Elasticache</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticbeanstalk">Elasticbeanstalk</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancing">Elasticloadbalancing</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancingv2">Elasticloadbalancingv2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearch">Elasticsearch</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearchservice">Elasticsearchservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elastictranscoder">Elastictranscoder</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elb">Elb</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elbv2">Elbv2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emr">Emr</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrcontainers">Emrcontainers</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrserverless">Emrserverless</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.es">Es</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridge">Eventbridge</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridgev2">Eventbridgev2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.events">Events</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evidently">Evidently</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evs">Evs</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.finspace">Finspace</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.firehose">Firehose</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fis">Fis</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fms">Fms</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fsx">Fsx</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gamelift">Gamelift</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glacier">Glacier</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.globalaccelerator">Globalaccelerator</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glue">Glue</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gluedatabrew">Gluedatabrew</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.grafana">Grafana</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.greengrass">Greengrass</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.groundstation">Groundstation</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.guardduty">Guardduty</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.healthlake">Healthlake</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iam">Iam</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.identitystore">Identitystore</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.imagebuilder">Imagebuilder</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector">Inspector</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector2">Inspector2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspectorv2">Inspectorv2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.interconnect">Interconnect</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.internetmonitor">Internetmonitor</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.invoicing">Invoicing</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iot">Iot</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivs">Ivs</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivschat">Ivschat</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafka">Kafka</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafkaconnect">Kafkaconnect</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kendra">Kendra</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.keyspaces">Keyspaces</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesis">Kinesis</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalytics">Kinesisanalytics</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalyticsv2">Kinesisanalyticsv2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisvideo">Kinesisvideo</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kms">Kms</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lakeformation">Lakeformation</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambda">Lambda</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdacore">Lambdacore</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdamicrovms">Lambdamicrovms</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdaweb">Lambdaweb</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.launchwizard">Launchwizard</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lex">Lex</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuilding">Lexmodelbuilding</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuildingservice">Lexmodelbuildingservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodels">Lexmodels</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelsv2">Lexmodelsv2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexv2Models">Lexv2Models</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.licensemanager">Licensemanager</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lightsail">Lightsail</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.location">Location</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.locationservice">Locationservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.logs">Logs</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.m2">M2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.macie2">Macie2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mailmanager">Mailmanager</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.managedgrafana">Managedgrafana</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconnect">Mediaconnect</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconvert">Mediaconvert</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.medialive">Medialive</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackage">Mediapackage</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagev2">Mediapackagev2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagevod">Mediapackagevod</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediastore">Mediastore</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.memorydb">Memorydb</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mgn">Mgn</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mpa">Mpa</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mq">Mq</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.msk">Msk</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaa">Mwaa</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaaserverless">Mwaaserverless</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptune">Neptune</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptunegraph">Neptunegraph</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkfirewall">Networkfirewall</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkflowmonitor">Networkflowmonitor</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmanager">Networkmanager</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmonitor">Networkmonitor</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networksecuritymanager">Networksecuritymanager</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notifications">Notifications</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notificationscontacts">Notificationscontacts</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.oam">Oam</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.observabilityadmin">Observabilityadmin</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.odb">Odb</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearch">Opensearch</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchingestion">Opensearchingestion</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchserverless">Opensearchserverless</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchservice">Opensearchservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.organizations">Organizations</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.osis">Osis</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.outposts">Outposts</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.paymentcryptography">Paymentcryptography</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcaconnectorad">Pcaconnectorad</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcs">Pcs</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpoint">Pinpoint</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpointsmsvoicev2">Pinpointsmsvoicev2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pipes">Pipes</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.polly">Polly</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricing">Pricing</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricingplanmanager">Pricingplanmanager</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheus">Prometheus</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheusservice">Prometheusservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qbusiness">Qbusiness</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qldb">Qldb</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.quicksight">Quicksight</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ram">Ram</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rbin">Rbin</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rds">Rds</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdata">Rdsdata</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdataservice">Rdsdataservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.recyclebin">Recyclebin</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshift">Redshift</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdata">Redshiftdata</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdataapiservice">Redshiftdataapiservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftserverless">Redshiftserverless</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rekognition">Rekognition</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehub">Resiliencehub</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehubv2">Resiliencehubv2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourceexplorer2">Resourceexplorer2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroups">Resourcegroups</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstagging">Resourcegroupstagging</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstaggingapi">Resourcegroupstaggingapi</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rolesanywhere">Rolesanywhere</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53">Route53</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Domains">Route53Domains</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Profiles">Route53Profiles</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoverycontrolconfig">Route53Recoverycontrolconfig</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoveryreadiness">Route53Recoveryreadiness</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Resolver">Route53Resolver</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rum">Rum</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3">S3</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Api">S3Api</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Control">S3Control</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Files">S3Files</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Outposts">S3Outposts</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Tables">S3Tables</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Vectors">S3Vectors</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sagemaker">Sagemaker</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.savingsplans">Savingsplans</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.scheduler">Scheduler</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.schemas">Schemas</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.secretsmanager">Secretsmanager</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityhub">Securityhub</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityir">Securityir</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securitylake">Securitylake</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapplicationrepository">Serverlessapplicationrepository</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapprepo">Serverlessapprepo</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessrepo">Serverlessrepo</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalog">Servicecatalog</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalogappregistry">Servicecatalogappregistry</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicediscovery">Servicediscovery</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicequotas">Servicequotas</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ses">Ses</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sesv2">Sesv2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sfn">Sfn</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.shield">Shield</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.signer">Signer</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sns">Sns</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sqs">Sqs</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssm">Ssm</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmcontacts">Ssmcontacts</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmincidents">Ssmincidents</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmquicksetup">Ssmquicksetup</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmsap">Ssmsap</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sso">Sso</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssoadmin">Ssoadmin</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.stepfunctions">Stepfunctions</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.storagegateway">Storagegateway</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sts">Sts</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.swf">Swf</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.synthetics">Synthetics</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.taxsettings">Taxsettings</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreaminfluxdb">Timestreaminfluxdb</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamquery">Timestreamquery</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamwrite">Timestreamwrite</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribe">Transcribe</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribeservice">Transcribeservice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transfer">Transfer</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.uxc">Uxc</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.verifiedpermissions">Verifiedpermissions</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.vpclattice">Vpclattice</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.waf">Waf</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafregional">Wafregional</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafv2">Wafv2</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wellarchitected">Wellarchitected</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workmail">Workmail</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspaces">Workspaces</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspacesweb">Workspacesweb</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderEndpoints.property.xray">Xray</a></code> | <code>*string</code> | Use this to override the default service endpoint URL. |

---

##### `Accessanalyzer`<sup>Optional</sup> <a name="Accessanalyzer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accessanalyzer"></a>

```go
Accessanalyzer *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#accessanalyzer | AwsProvider#accessanalyzer}

---

##### `Account`<sup>Optional</sup> <a name="Account" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.account"></a>

```go
Account *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#account | AwsProvider#account}

---

##### `Accountaccess`<sup>Optional</sup> <a name="Accountaccess" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.accountaccess"></a>

```go
Accountaccess *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#accountaccess | AwsProvider#accountaccess}

---

##### `Acm`<sup>Optional</sup> <a name="Acm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acm"></a>

```go
Acm *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#acm | AwsProvider#acm}

---

##### `Acmpca`<sup>Optional</sup> <a name="Acmpca" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.acmpca"></a>

```go
Acmpca *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#acmpca | AwsProvider#acmpca}

---

##### `Agentregistry`<sup>Optional</sup> <a name="Agentregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.agentregistry"></a>

```go
Agentregistry *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#agentregistry | AwsProvider#agentregistry}

---

##### `Amg`<sup>Optional</sup> <a name="Amg" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amg"></a>

```go
Amg *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amg | AwsProvider#amg}

---

##### `Amp`<sup>Optional</sup> <a name="Amp" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amp"></a>

```go
Amp *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amp | AwsProvider#amp}

---

##### `Amplify`<sup>Optional</sup> <a name="Amplify" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.amplify"></a>

```go
Amplify *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#amplify | AwsProvider#amplify}

---

##### `Apigateway`<sup>Optional</sup> <a name="Apigateway" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigateway"></a>

```go
Apigateway *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apigateway | AwsProvider#apigateway}

---

##### `Apigatewayv2`<sup>Optional</sup> <a name="Apigatewayv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apigatewayv2"></a>

```go
Apigatewayv2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apigatewayv2 | AwsProvider#apigatewayv2}

---

##### `Appautoscaling`<sup>Optional</sup> <a name="Appautoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appautoscaling"></a>

```go
Appautoscaling *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appautoscaling | AwsProvider#appautoscaling}

---

##### `Appconfig`<sup>Optional</sup> <a name="Appconfig" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appconfig"></a>

```go
Appconfig *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appconfig | AwsProvider#appconfig}

---

##### `Appfabric`<sup>Optional</sup> <a name="Appfabric" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appfabric"></a>

```go
Appfabric *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appfabric | AwsProvider#appfabric}

---

##### `Appflow`<sup>Optional</sup> <a name="Appflow" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appflow"></a>

```go
Appflow *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appflow | AwsProvider#appflow}

---

##### `Appintegrations`<sup>Optional</sup> <a name="Appintegrations" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrations"></a>

```go
Appintegrations *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appintegrations | AwsProvider#appintegrations}

---

##### `Appintegrationsservice`<sup>Optional</sup> <a name="Appintegrationsservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appintegrationsservice"></a>

```go
Appintegrationsservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appintegrationsservice | AwsProvider#appintegrationsservice}

---

##### `Applicationautoscaling`<sup>Optional</sup> <a name="Applicationautoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationautoscaling"></a>

```go
Applicationautoscaling *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationautoscaling | AwsProvider#applicationautoscaling}

---

##### `Applicationinsights`<sup>Optional</sup> <a name="Applicationinsights" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationinsights"></a>

```go
Applicationinsights *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationinsights | AwsProvider#applicationinsights}

---

##### `Applicationsignals`<sup>Optional</sup> <a name="Applicationsignals" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.applicationsignals"></a>

```go
Applicationsignals *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#applicationsignals | AwsProvider#applicationsignals}

---

##### `Appmesh`<sup>Optional</sup> <a name="Appmesh" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appmesh"></a>

```go
Appmesh *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appmesh | AwsProvider#appmesh}

---

##### `Appregistry`<sup>Optional</sup> <a name="Appregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appregistry"></a>

```go
Appregistry *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appregistry | AwsProvider#appregistry}

---

##### `Apprunner`<sup>Optional</sup> <a name="Apprunner" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.apprunner"></a>

```go
Apprunner *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#apprunner | AwsProvider#apprunner}

---

##### `Appstream`<sup>Optional</sup> <a name="Appstream" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appstream"></a>

```go
Appstream *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appstream | AwsProvider#appstream}

---

##### `Appsync`<sup>Optional</sup> <a name="Appsync" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.appsync"></a>

```go
Appsync *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#appsync | AwsProvider#appsync}

---

##### `Arcregionswitch`<sup>Optional</sup> <a name="Arcregionswitch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arcregionswitch"></a>

```go
Arcregionswitch *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#arcregionswitch | AwsProvider#arcregionswitch}

---

##### `Arczonalshift`<sup>Optional</sup> <a name="Arczonalshift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.arczonalshift"></a>

```go
Arczonalshift *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#arczonalshift | AwsProvider#arczonalshift}

---

##### `Athena`<sup>Optional</sup> <a name="Athena" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.athena"></a>

```go
Athena *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#athena | AwsProvider#athena}

---

##### `Auditmanager`<sup>Optional</sup> <a name="Auditmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.auditmanager"></a>

```go
Auditmanager *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#auditmanager | AwsProvider#auditmanager}

---

##### `Autoscaling`<sup>Optional</sup> <a name="Autoscaling" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscaling"></a>

```go
Autoscaling *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#autoscaling | AwsProvider#autoscaling}

---

##### `Autoscalingplans`<sup>Optional</sup> <a name="Autoscalingplans" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.autoscalingplans"></a>

```go
Autoscalingplans *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#autoscalingplans | AwsProvider#autoscalingplans}

---

##### `Backup`<sup>Optional</sup> <a name="Backup" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.backup"></a>

```go
Backup *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#backup | AwsProvider#backup}

---

##### `Batch`<sup>Optional</sup> <a name="Batch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.batch"></a>

```go
Batch *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#batch | AwsProvider#batch}

---

##### `Bcmdataexports`<sup>Optional</sup> <a name="Bcmdataexports" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bcmdataexports"></a>

```go
Bcmdataexports *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bcmdataexports | AwsProvider#bcmdataexports}

---

##### `Beanstalk`<sup>Optional</sup> <a name="Beanstalk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.beanstalk"></a>

```go
Beanstalk *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#beanstalk | AwsProvider#beanstalk}

---

##### `Bedrock`<sup>Optional</sup> <a name="Bedrock" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrock"></a>

```go
Bedrock *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrock | AwsProvider#bedrock}

---

##### `Bedrockagent`<sup>Optional</sup> <a name="Bedrockagent" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagent"></a>

```go
Bedrockagent *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockagent | AwsProvider#bedrockagent}

---

##### `Bedrockagentcore`<sup>Optional</sup> <a name="Bedrockagentcore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockagentcore"></a>

```go
Bedrockagentcore *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockagentcore | AwsProvider#bedrockagentcore}

---

##### `Bedrockdataautomation`<sup>Optional</sup> <a name="Bedrockdataautomation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockdataautomation"></a>

```go
Bedrockdataautomation *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockdataautomation | AwsProvider#bedrockdataautomation}

---

##### `Bedrockruntime`<sup>Optional</sup> <a name="Bedrockruntime" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.bedrockruntime"></a>

```go
Bedrockruntime *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#bedrockruntime | AwsProvider#bedrockruntime}

---

##### `Billing`<sup>Optional</sup> <a name="Billing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.billing"></a>

```go
Billing *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#billing | AwsProvider#billing}

---

##### `Budgets`<sup>Optional</sup> <a name="Budgets" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.budgets"></a>

```go
Budgets *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#budgets | AwsProvider#budgets}

---

##### `Ce`<sup>Optional</sup> <a name="Ce" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ce"></a>

```go
Ce *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ce | AwsProvider#ce}

---

##### `Chatbot`<sup>Optional</sup> <a name="Chatbot" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chatbot"></a>

```go
Chatbot *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chatbot | AwsProvider#chatbot}

---

##### `Chime`<sup>Optional</sup> <a name="Chime" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chime"></a>

```go
Chime *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chime | AwsProvider#chime}

---

##### `Chimesdkmediapipelines`<sup>Optional</sup> <a name="Chimesdkmediapipelines" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkmediapipelines"></a>

```go
Chimesdkmediapipelines *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chimesdkmediapipelines | AwsProvider#chimesdkmediapipelines}

---

##### `Chimesdkvoice`<sup>Optional</sup> <a name="Chimesdkvoice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.chimesdkvoice"></a>

```go
Chimesdkvoice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#chimesdkvoice | AwsProvider#chimesdkvoice}

---

##### `Cleanrooms`<sup>Optional</sup> <a name="Cleanrooms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cleanrooms"></a>

```go
Cleanrooms *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cleanrooms | AwsProvider#cleanrooms}

---

##### `Cloud9`<sup>Optional</sup> <a name="Cloud9" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloud9"></a>

```go
Cloud9 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloud9 | AwsProvider#cloud9}

---

##### `Cloudcontrol`<sup>Optional</sup> <a name="Cloudcontrol" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrol"></a>

```go
Cloudcontrol *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudcontrol | AwsProvider#cloudcontrol}

---

##### `Cloudcontrolapi`<sup>Optional</sup> <a name="Cloudcontrolapi" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudcontrolapi"></a>

```go
Cloudcontrolapi *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudcontrolapi | AwsProvider#cloudcontrolapi}

---

##### `Cloudformation`<sup>Optional</sup> <a name="Cloudformation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudformation"></a>

```go
Cloudformation *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudformation | AwsProvider#cloudformation}

---

##### `Cloudfront`<sup>Optional</sup> <a name="Cloudfront" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfront"></a>

```go
Cloudfront *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudfront | AwsProvider#cloudfront}

---

##### `Cloudfrontkeyvaluestore`<sup>Optional</sup> <a name="Cloudfrontkeyvaluestore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudfrontkeyvaluestore"></a>

```go
Cloudfrontkeyvaluestore *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudfrontkeyvaluestore | AwsProvider#cloudfrontkeyvaluestore}

---

##### `Cloudhsm`<sup>Optional</sup> <a name="Cloudhsm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsm"></a>

```go
Cloudhsm *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudhsm | AwsProvider#cloudhsm}

---

##### `Cloudhsmv2`<sup>Optional</sup> <a name="Cloudhsmv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudhsmv2"></a>

```go
Cloudhsmv2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudhsmv2 | AwsProvider#cloudhsmv2}

---

##### `Cloudsearch`<sup>Optional</sup> <a name="Cloudsearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudsearch"></a>

```go
Cloudsearch *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudsearch | AwsProvider#cloudsearch}

---

##### `Cloudtrail`<sup>Optional</sup> <a name="Cloudtrail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudtrail"></a>

```go
Cloudtrail *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudtrail | AwsProvider#cloudtrail}

---

##### `Cloudwatch`<sup>Optional</sup> <a name="Cloudwatch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatch"></a>

```go
Cloudwatch *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatch | AwsProvider#cloudwatch}

---

##### `Cloudwatchevents`<sup>Optional</sup> <a name="Cloudwatchevents" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevents"></a>

```go
Cloudwatchevents *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchevents | AwsProvider#cloudwatchevents}

---

##### `Cloudwatchevidently`<sup>Optional</sup> <a name="Cloudwatchevidently" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchevidently"></a>

```go
Cloudwatchevidently *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchevidently | AwsProvider#cloudwatchevidently}

---

##### `Cloudwatchlog`<sup>Optional</sup> <a name="Cloudwatchlog" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlog"></a>

```go
Cloudwatchlog *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchlog | AwsProvider#cloudwatchlog}

---

##### `Cloudwatchlogs`<sup>Optional</sup> <a name="Cloudwatchlogs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchlogs"></a>

```go
Cloudwatchlogs *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchlogs | AwsProvider#cloudwatchlogs}

---

##### `Cloudwatchobservabilityaccessmanager`<sup>Optional</sup> <a name="Cloudwatchobservabilityaccessmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchobservabilityaccessmanager"></a>

```go
Cloudwatchobservabilityaccessmanager *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchobservabilityaccessmanager | AwsProvider#cloudwatchobservabilityaccessmanager}

---

##### `Cloudwatchomni`<sup>Optional</sup> <a name="Cloudwatchomni" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchomni"></a>

```go
Cloudwatchomni *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchomni | AwsProvider#cloudwatchomni}

---

##### `Cloudwatchrum`<sup>Optional</sup> <a name="Cloudwatchrum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cloudwatchrum"></a>

```go
Cloudwatchrum *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cloudwatchrum | AwsProvider#cloudwatchrum}

---

##### `Codeartifact`<sup>Optional</sup> <a name="Codeartifact" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeartifact"></a>

```go
Codeartifact *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeartifact | AwsProvider#codeartifact}

---

##### `Codebuild`<sup>Optional</sup> <a name="Codebuild" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codebuild"></a>

```go
Codebuild *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codebuild | AwsProvider#codebuild}

---

##### `Codecatalyst`<sup>Optional</sup> <a name="Codecatalyst" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecatalyst"></a>

```go
Codecatalyst *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codecatalyst | AwsProvider#codecatalyst}

---

##### `Codecommit`<sup>Optional</sup> <a name="Codecommit" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codecommit"></a>

```go
Codecommit *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codecommit | AwsProvider#codecommit}

---

##### `Codeconnections`<sup>Optional</sup> <a name="Codeconnections" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeconnections"></a>

```go
Codeconnections *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeconnections | AwsProvider#codeconnections}

---

##### `Codedeploy`<sup>Optional</sup> <a name="Codedeploy" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codedeploy"></a>

```go
Codedeploy *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codedeploy | AwsProvider#codedeploy}

---

##### `Codeguruprofiler`<sup>Optional</sup> <a name="Codeguruprofiler" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codeguruprofiler"></a>

```go
Codeguruprofiler *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codeguruprofiler | AwsProvider#codeguruprofiler}

---

##### `Codegurureviewer`<sup>Optional</sup> <a name="Codegurureviewer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codegurureviewer"></a>

```go
Codegurureviewer *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codegurureviewer | AwsProvider#codegurureviewer}

---

##### `Codepipeline`<sup>Optional</sup> <a name="Codepipeline" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codepipeline"></a>

```go
Codepipeline *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codepipeline | AwsProvider#codepipeline}

---

##### `Codestarconnections`<sup>Optional</sup> <a name="Codestarconnections" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarconnections"></a>

```go
Codestarconnections *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codestarconnections | AwsProvider#codestarconnections}

---

##### `Codestarnotifications`<sup>Optional</sup> <a name="Codestarnotifications" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.codestarnotifications"></a>

```go
Codestarnotifications *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#codestarnotifications | AwsProvider#codestarnotifications}

---

##### `Cognitoidentity`<sup>Optional</sup> <a name="Cognitoidentity" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentity"></a>

```go
Cognitoidentity *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidentity | AwsProvider#cognitoidentity}

---

##### `Cognitoidentityprovider`<sup>Optional</sup> <a name="Cognitoidentityprovider" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidentityprovider"></a>

```go
Cognitoidentityprovider *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidentityprovider | AwsProvider#cognitoidentityprovider}

---

##### `Cognitoidp`<sup>Optional</sup> <a name="Cognitoidp" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cognitoidp"></a>

```go
Cognitoidp *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cognitoidp | AwsProvider#cognitoidp}

---

##### `Comprehend`<sup>Optional</sup> <a name="Comprehend" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.comprehend"></a>

```go
Comprehend *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#comprehend | AwsProvider#comprehend}

---

##### `Computeoptimizer`<sup>Optional</sup> <a name="Computeoptimizer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.computeoptimizer"></a>

```go
Computeoptimizer *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#computeoptimizer | AwsProvider#computeoptimizer}

---

##### `Config`<sup>Optional</sup> <a name="Config" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.config"></a>

```go
Config *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#config | AwsProvider#config}

---

##### `Configservice`<sup>Optional</sup> <a name="Configservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.configservice"></a>

```go
Configservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#configservice | AwsProvider#configservice}

---

##### `Connect`<sup>Optional</sup> <a name="Connect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connect"></a>

```go
Connect *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#connect | AwsProvider#connect}

---

##### `Connectcases`<sup>Optional</sup> <a name="Connectcases" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.connectcases"></a>

```go
Connectcases *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#connectcases | AwsProvider#connectcases}

---

##### `Continuum`<sup>Optional</sup> <a name="Continuum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.continuum"></a>

```go
Continuum *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#continuum | AwsProvider#continuum}

---

##### `Controltower`<sup>Optional</sup> <a name="Controltower" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.controltower"></a>

```go
Controltower *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#controltower | AwsProvider#controltower}

---

##### `Costandusagereportservice`<sup>Optional</sup> <a name="Costandusagereportservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costandusagereportservice"></a>

```go
Costandusagereportservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costandusagereportservice | AwsProvider#costandusagereportservice}

---

##### `Costexplorer`<sup>Optional</sup> <a name="Costexplorer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costexplorer"></a>

```go
Costexplorer *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costexplorer | AwsProvider#costexplorer}

---

##### `Costoptimizationhub`<sup>Optional</sup> <a name="Costoptimizationhub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.costoptimizationhub"></a>

```go
Costoptimizationhub *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#costoptimizationhub | AwsProvider#costoptimizationhub}

---

##### `Cur`<sup>Optional</sup> <a name="Cur" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.cur"></a>

```go
Cur *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#cur | AwsProvider#cur}

---

##### `Customerprofiles`<sup>Optional</sup> <a name="Customerprofiles" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.customerprofiles"></a>

```go
Customerprofiles *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#customerprofiles | AwsProvider#customerprofiles}

---

##### `Databasemigration`<sup>Optional</sup> <a name="Databasemigration" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigration"></a>

```go
Databasemigration *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databasemigration | AwsProvider#databasemigration}

---

##### `Databasemigrationservice`<sup>Optional</sup> <a name="Databasemigrationservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databasemigrationservice"></a>

```go
Databasemigrationservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databasemigrationservice | AwsProvider#databasemigrationservice}

---

##### `Databrew`<sup>Optional</sup> <a name="Databrew" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.databrew"></a>

```go
Databrew *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#databrew | AwsProvider#databrew}

---

##### `Dataexchange`<sup>Optional</sup> <a name="Dataexchange" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dataexchange"></a>

```go
Dataexchange *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dataexchange | AwsProvider#dataexchange}

---

##### `Datapipeline`<sup>Optional</sup> <a name="Datapipeline" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datapipeline"></a>

```go
Datapipeline *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datapipeline | AwsProvider#datapipeline}

---

##### `Datasync`<sup>Optional</sup> <a name="Datasync" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datasync"></a>

```go
Datasync *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datasync | AwsProvider#datasync}

---

##### `Datazone`<sup>Optional</sup> <a name="Datazone" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.datazone"></a>

```go
Datazone *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#datazone | AwsProvider#datazone}

---

##### `Dax`<sup>Optional</sup> <a name="Dax" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dax"></a>

```go
Dax *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dax | AwsProvider#dax}

---

##### `Deploy`<sup>Optional</sup> <a name="Deploy" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.deploy"></a>

```go
Deploy *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#deploy | AwsProvider#deploy}

---

##### `Detective`<sup>Optional</sup> <a name="Detective" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.detective"></a>

```go
Detective *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#detective | AwsProvider#detective}

---

##### `Devicefarm`<sup>Optional</sup> <a name="Devicefarm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devicefarm"></a>

```go
Devicefarm *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devicefarm | AwsProvider#devicefarm}

---

##### `Devopsagent`<sup>Optional</sup> <a name="Devopsagent" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsagent"></a>

```go
Devopsagent *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devopsagent | AwsProvider#devopsagent}

---

##### `Devopsguru`<sup>Optional</sup> <a name="Devopsguru" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.devopsguru"></a>

```go
Devopsguru *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#devopsguru | AwsProvider#devopsguru}

---

##### `Directconnect`<sup>Optional</sup> <a name="Directconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directconnect"></a>

```go
Directconnect *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directconnect | AwsProvider#directconnect}

---

##### `Directoryservice`<sup>Optional</sup> <a name="Directoryservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservice"></a>

```go
Directoryservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directoryservice | AwsProvider#directoryservice}

---

##### `Directoryservicedata`<sup>Optional</sup> <a name="Directoryservicedata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.directoryservicedata"></a>

```go
Directoryservicedata *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#directoryservicedata | AwsProvider#directoryservicedata}

---

##### `Dlm`<sup>Optional</sup> <a name="Dlm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dlm"></a>

```go
Dlm *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dlm | AwsProvider#dlm}

---

##### `Dms`<sup>Optional</sup> <a name="Dms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dms"></a>

```go
Dms *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dms | AwsProvider#dms}

---

##### `Docdb`<sup>Optional</sup> <a name="Docdb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdb"></a>

```go
Docdb *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#docdb | AwsProvider#docdb}

---

##### `Docdbelastic`<sup>Optional</sup> <a name="Docdbelastic" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.docdbelastic"></a>

```go
Docdbelastic *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#docdbelastic | AwsProvider#docdbelastic}

---

##### `Drs`<sup>Optional</sup> <a name="Drs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.drs"></a>

```go
Drs *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#drs | AwsProvider#drs}

---

##### `Ds`<sup>Optional</sup> <a name="Ds" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ds"></a>

```go
Ds *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ds | AwsProvider#ds}

---

##### `Dsql`<sup>Optional</sup> <a name="Dsql" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dsql"></a>

```go
Dsql *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dsql | AwsProvider#dsql}

---

##### `Dynamodb`<sup>Optional</sup> <a name="Dynamodb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.dynamodb"></a>

```go
Dynamodb *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#dynamodb | AwsProvider#dynamodb}

---

##### `Ec2`<sup>Optional</sup> <a name="Ec2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ec2"></a>

```go
Ec2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ec2 | AwsProvider#ec2}

---

##### `Ecr`<sup>Optional</sup> <a name="Ecr" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecr"></a>

```go
Ecr *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecr | AwsProvider#ecr}

---

##### `Ecrpublic`<sup>Optional</sup> <a name="Ecrpublic" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecrpublic"></a>

```go
Ecrpublic *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecrpublic | AwsProvider#ecrpublic}

---

##### `Ecs`<sup>Optional</sup> <a name="Ecs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ecs"></a>

```go
Ecs *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ecs | AwsProvider#ecs}

---

##### `Efs`<sup>Optional</sup> <a name="Efs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.efs"></a>

```go
Efs *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#efs | AwsProvider#efs}

---

##### `Eks`<sup>Optional</sup> <a name="Eks" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eks"></a>

```go
Eks *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eks | AwsProvider#eks}

---

##### `Elasticache`<sup>Optional</sup> <a name="Elasticache" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticache"></a>

```go
Elasticache *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticache | AwsProvider#elasticache}

---

##### `Elasticbeanstalk`<sup>Optional</sup> <a name="Elasticbeanstalk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticbeanstalk"></a>

```go
Elasticbeanstalk *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticbeanstalk | AwsProvider#elasticbeanstalk}

---

##### `Elasticloadbalancing`<sup>Optional</sup> <a name="Elasticloadbalancing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancing"></a>

```go
Elasticloadbalancing *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticloadbalancing | AwsProvider#elasticloadbalancing}

---

##### `Elasticloadbalancingv2`<sup>Optional</sup> <a name="Elasticloadbalancingv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticloadbalancingv2"></a>

```go
Elasticloadbalancingv2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticloadbalancingv2 | AwsProvider#elasticloadbalancingv2}

---

##### `Elasticsearch`<sup>Optional</sup> <a name="Elasticsearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearch"></a>

```go
Elasticsearch *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticsearch | AwsProvider#elasticsearch}

---

##### `Elasticsearchservice`<sup>Optional</sup> <a name="Elasticsearchservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elasticsearchservice"></a>

```go
Elasticsearchservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elasticsearchservice | AwsProvider#elasticsearchservice}

---

##### `Elastictranscoder`<sup>Optional</sup> <a name="Elastictranscoder" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elastictranscoder"></a>

```go
Elastictranscoder *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elastictranscoder | AwsProvider#elastictranscoder}

---

##### `Elb`<sup>Optional</sup> <a name="Elb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elb"></a>

```go
Elb *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elb | AwsProvider#elb}

---

##### `Elbv2`<sup>Optional</sup> <a name="Elbv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.elbv2"></a>

```go
Elbv2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#elbv2 | AwsProvider#elbv2}

---

##### `Emr`<sup>Optional</sup> <a name="Emr" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emr"></a>

```go
Emr *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emr | AwsProvider#emr}

---

##### `Emrcontainers`<sup>Optional</sup> <a name="Emrcontainers" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrcontainers"></a>

```go
Emrcontainers *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emrcontainers | AwsProvider#emrcontainers}

---

##### `Emrserverless`<sup>Optional</sup> <a name="Emrserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.emrserverless"></a>

```go
Emrserverless *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#emrserverless | AwsProvider#emrserverless}

---

##### `Es`<sup>Optional</sup> <a name="Es" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.es"></a>

```go
Es *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#es | AwsProvider#es}

---

##### `Eventbridge`<sup>Optional</sup> <a name="Eventbridge" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridge"></a>

```go
Eventbridge *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eventbridge | AwsProvider#eventbridge}

---

##### `Eventbridgev2`<sup>Optional</sup> <a name="Eventbridgev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.eventbridgev2"></a>

```go
Eventbridgev2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#eventbridgev2 | AwsProvider#eventbridgev2}

---

##### `Events`<sup>Optional</sup> <a name="Events" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.events"></a>

```go
Events *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#events | AwsProvider#events}

---

##### `Evidently`<sup>Optional</sup> <a name="Evidently" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evidently"></a>

```go
Evidently *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#evidently | AwsProvider#evidently}

---

##### `Evs`<sup>Optional</sup> <a name="Evs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.evs"></a>

```go
Evs *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#evs | AwsProvider#evs}

---

##### `Finspace`<sup>Optional</sup> <a name="Finspace" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.finspace"></a>

```go
Finspace *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#finspace | AwsProvider#finspace}

---

##### `Firehose`<sup>Optional</sup> <a name="Firehose" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.firehose"></a>

```go
Firehose *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#firehose | AwsProvider#firehose}

---

##### `Fis`<sup>Optional</sup> <a name="Fis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fis"></a>

```go
Fis *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fis | AwsProvider#fis}

---

##### `Fms`<sup>Optional</sup> <a name="Fms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fms"></a>

```go
Fms *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fms | AwsProvider#fms}

---

##### `Fsx`<sup>Optional</sup> <a name="Fsx" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.fsx"></a>

```go
Fsx *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#fsx | AwsProvider#fsx}

---

##### `Gamelift`<sup>Optional</sup> <a name="Gamelift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gamelift"></a>

```go
Gamelift *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#gamelift | AwsProvider#gamelift}

---

##### `Glacier`<sup>Optional</sup> <a name="Glacier" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glacier"></a>

```go
Glacier *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#glacier | AwsProvider#glacier}

---

##### `Globalaccelerator`<sup>Optional</sup> <a name="Globalaccelerator" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.globalaccelerator"></a>

```go
Globalaccelerator *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#globalaccelerator | AwsProvider#globalaccelerator}

---

##### `Glue`<sup>Optional</sup> <a name="Glue" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.glue"></a>

```go
Glue *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#glue | AwsProvider#glue}

---

##### `Gluedatabrew`<sup>Optional</sup> <a name="Gluedatabrew" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.gluedatabrew"></a>

```go
Gluedatabrew *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#gluedatabrew | AwsProvider#gluedatabrew}

---

##### `Grafana`<sup>Optional</sup> <a name="Grafana" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.grafana"></a>

```go
Grafana *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#grafana | AwsProvider#grafana}

---

##### `Greengrass`<sup>Optional</sup> <a name="Greengrass" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.greengrass"></a>

```go
Greengrass *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#greengrass | AwsProvider#greengrass}

---

##### `Groundstation`<sup>Optional</sup> <a name="Groundstation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.groundstation"></a>

```go
Groundstation *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#groundstation | AwsProvider#groundstation}

---

##### `Guardduty`<sup>Optional</sup> <a name="Guardduty" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.guardduty"></a>

```go
Guardduty *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#guardduty | AwsProvider#guardduty}

---

##### `Healthlake`<sup>Optional</sup> <a name="Healthlake" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.healthlake"></a>

```go
Healthlake *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#healthlake | AwsProvider#healthlake}

---

##### `Iam`<sup>Optional</sup> <a name="Iam" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iam"></a>

```go
Iam *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#iam | AwsProvider#iam}

---

##### `Identitystore`<sup>Optional</sup> <a name="Identitystore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.identitystore"></a>

```go
Identitystore *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#identitystore | AwsProvider#identitystore}

---

##### `Imagebuilder`<sup>Optional</sup> <a name="Imagebuilder" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.imagebuilder"></a>

```go
Imagebuilder *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#imagebuilder | AwsProvider#imagebuilder}

---

##### `Inspector`<sup>Optional</sup> <a name="Inspector" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector"></a>

```go
Inspector *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspector | AwsProvider#inspector}

---

##### `Inspector2`<sup>Optional</sup> <a name="Inspector2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspector2"></a>

```go
Inspector2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspector2 | AwsProvider#inspector2}

---

##### `Inspectorv2`<sup>Optional</sup> <a name="Inspectorv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.inspectorv2"></a>

```go
Inspectorv2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#inspectorv2 | AwsProvider#inspectorv2}

---

##### `Interconnect`<sup>Optional</sup> <a name="Interconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.interconnect"></a>

```go
Interconnect *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#interconnect | AwsProvider#interconnect}

---

##### `Internetmonitor`<sup>Optional</sup> <a name="Internetmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.internetmonitor"></a>

```go
Internetmonitor *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#internetmonitor | AwsProvider#internetmonitor}

---

##### `Invoicing`<sup>Optional</sup> <a name="Invoicing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.invoicing"></a>

```go
Invoicing *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#invoicing | AwsProvider#invoicing}

---

##### `Iot`<sup>Optional</sup> <a name="Iot" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.iot"></a>

```go
Iot *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#iot | AwsProvider#iot}

---

##### `Ivs`<sup>Optional</sup> <a name="Ivs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivs"></a>

```go
Ivs *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ivs | AwsProvider#ivs}

---

##### `Ivschat`<sup>Optional</sup> <a name="Ivschat" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ivschat"></a>

```go
Ivschat *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ivschat | AwsProvider#ivschat}

---

##### `Kafka`<sup>Optional</sup> <a name="Kafka" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafka"></a>

```go
Kafka *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kafka | AwsProvider#kafka}

---

##### `Kafkaconnect`<sup>Optional</sup> <a name="Kafkaconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kafkaconnect"></a>

```go
Kafkaconnect *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kafkaconnect | AwsProvider#kafkaconnect}

---

##### `Kendra`<sup>Optional</sup> <a name="Kendra" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kendra"></a>

```go
Kendra *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kendra | AwsProvider#kendra}

---

##### `Keyspaces`<sup>Optional</sup> <a name="Keyspaces" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.keyspaces"></a>

```go
Keyspaces *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#keyspaces | AwsProvider#keyspaces}

---

##### `Kinesis`<sup>Optional</sup> <a name="Kinesis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesis"></a>

```go
Kinesis *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesis | AwsProvider#kinesis}

---

##### `Kinesisanalytics`<sup>Optional</sup> <a name="Kinesisanalytics" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalytics"></a>

```go
Kinesisanalytics *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisanalytics | AwsProvider#kinesisanalytics}

---

##### `Kinesisanalyticsv2`<sup>Optional</sup> <a name="Kinesisanalyticsv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisanalyticsv2"></a>

```go
Kinesisanalyticsv2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisanalyticsv2 | AwsProvider#kinesisanalyticsv2}

---

##### `Kinesisvideo`<sup>Optional</sup> <a name="Kinesisvideo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kinesisvideo"></a>

```go
Kinesisvideo *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kinesisvideo | AwsProvider#kinesisvideo}

---

##### `Kms`<sup>Optional</sup> <a name="Kms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.kms"></a>

```go
Kms *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#kms | AwsProvider#kms}

---

##### `Lakeformation`<sup>Optional</sup> <a name="Lakeformation" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lakeformation"></a>

```go
Lakeformation *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lakeformation | AwsProvider#lakeformation}

---

##### `Lambda`<sup>Optional</sup> <a name="Lambda" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambda"></a>

```go
Lambda *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambda | AwsProvider#lambda}

---

##### `Lambdacore`<sup>Optional</sup> <a name="Lambdacore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdacore"></a>

```go
Lambdacore *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdacore | AwsProvider#lambdacore}

---

##### `Lambdamicrovms`<sup>Optional</sup> <a name="Lambdamicrovms" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdamicrovms"></a>

```go
Lambdamicrovms *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdamicrovms | AwsProvider#lambdamicrovms}

---

##### `Lambdaweb`<sup>Optional</sup> <a name="Lambdaweb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lambdaweb"></a>

```go
Lambdaweb *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lambdaweb | AwsProvider#lambdaweb}

---

##### `Launchwizard`<sup>Optional</sup> <a name="Launchwizard" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.launchwizard"></a>

```go
Launchwizard *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#launchwizard | AwsProvider#launchwizard}

---

##### `Lex`<sup>Optional</sup> <a name="Lex" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lex"></a>

```go
Lex *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lex | AwsProvider#lex}

---

##### `Lexmodelbuilding`<sup>Optional</sup> <a name="Lexmodelbuilding" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuilding"></a>

```go
Lexmodelbuilding *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelbuilding | AwsProvider#lexmodelbuilding}

---

##### `Lexmodelbuildingservice`<sup>Optional</sup> <a name="Lexmodelbuildingservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelbuildingservice"></a>

```go
Lexmodelbuildingservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelbuildingservice | AwsProvider#lexmodelbuildingservice}

---

##### `Lexmodels`<sup>Optional</sup> <a name="Lexmodels" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodels"></a>

```go
Lexmodels *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodels | AwsProvider#lexmodels}

---

##### `Lexmodelsv2`<sup>Optional</sup> <a name="Lexmodelsv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexmodelsv2"></a>

```go
Lexmodelsv2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexmodelsv2 | AwsProvider#lexmodelsv2}

---

##### `Lexv2Models`<sup>Optional</sup> <a name="Lexv2Models" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lexv2Models"></a>

```go
Lexv2Models *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lexv2models | AwsProvider#lexv2models}

---

##### `Licensemanager`<sup>Optional</sup> <a name="Licensemanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.licensemanager"></a>

```go
Licensemanager *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#licensemanager | AwsProvider#licensemanager}

---

##### `Lightsail`<sup>Optional</sup> <a name="Lightsail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.lightsail"></a>

```go
Lightsail *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#lightsail | AwsProvider#lightsail}

---

##### `Location`<sup>Optional</sup> <a name="Location" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.location"></a>

```go
Location *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#location | AwsProvider#location}

---

##### `Locationservice`<sup>Optional</sup> <a name="Locationservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.locationservice"></a>

```go
Locationservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#locationservice | AwsProvider#locationservice}

---

##### `Logs`<sup>Optional</sup> <a name="Logs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.logs"></a>

```go
Logs *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#logs | AwsProvider#logs}

---

##### `M2`<sup>Optional</sup> <a name="M2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.m2"></a>

```go
M2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#m2 | AwsProvider#m2}

---

##### `Macie2`<sup>Optional</sup> <a name="Macie2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.macie2"></a>

```go
Macie2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#macie2 | AwsProvider#macie2}

---

##### `Mailmanager`<sup>Optional</sup> <a name="Mailmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mailmanager"></a>

```go
Mailmanager *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mailmanager | AwsProvider#mailmanager}

---

##### `Managedgrafana`<sup>Optional</sup> <a name="Managedgrafana" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.managedgrafana"></a>

```go
Managedgrafana *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#managedgrafana | AwsProvider#managedgrafana}

---

##### `Mediaconnect`<sup>Optional</sup> <a name="Mediaconnect" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconnect"></a>

```go
Mediaconnect *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediaconnect | AwsProvider#mediaconnect}

---

##### `Mediaconvert`<sup>Optional</sup> <a name="Mediaconvert" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediaconvert"></a>

```go
Mediaconvert *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediaconvert | AwsProvider#mediaconvert}

---

##### `Medialive`<sup>Optional</sup> <a name="Medialive" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.medialive"></a>

```go
Medialive *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#medialive | AwsProvider#medialive}

---

##### `Mediapackage`<sup>Optional</sup> <a name="Mediapackage" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackage"></a>

```go
Mediapackage *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackage | AwsProvider#mediapackage}

---

##### `Mediapackagev2`<sup>Optional</sup> <a name="Mediapackagev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagev2"></a>

```go
Mediapackagev2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackagev2 | AwsProvider#mediapackagev2}

---

##### `Mediapackagevod`<sup>Optional</sup> <a name="Mediapackagevod" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediapackagevod"></a>

```go
Mediapackagevod *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediapackagevod | AwsProvider#mediapackagevod}

---

##### `Mediastore`<sup>Optional</sup> <a name="Mediastore" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mediastore"></a>

```go
Mediastore *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mediastore | AwsProvider#mediastore}

---

##### `Memorydb`<sup>Optional</sup> <a name="Memorydb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.memorydb"></a>

```go
Memorydb *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#memorydb | AwsProvider#memorydb}

---

##### `Mgn`<sup>Optional</sup> <a name="Mgn" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mgn"></a>

```go
Mgn *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mgn | AwsProvider#mgn}

---

##### `Mpa`<sup>Optional</sup> <a name="Mpa" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mpa"></a>

```go
Mpa *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mpa | AwsProvider#mpa}

---

##### `Mq`<sup>Optional</sup> <a name="Mq" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mq"></a>

```go
Mq *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mq | AwsProvider#mq}

---

##### `Msk`<sup>Optional</sup> <a name="Msk" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.msk"></a>

```go
Msk *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#msk | AwsProvider#msk}

---

##### `Mwaa`<sup>Optional</sup> <a name="Mwaa" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaa"></a>

```go
Mwaa *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mwaa | AwsProvider#mwaa}

---

##### `Mwaaserverless`<sup>Optional</sup> <a name="Mwaaserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.mwaaserverless"></a>

```go
Mwaaserverless *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#mwaaserverless | AwsProvider#mwaaserverless}

---

##### `Neptune`<sup>Optional</sup> <a name="Neptune" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptune"></a>

```go
Neptune *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#neptune | AwsProvider#neptune}

---

##### `Neptunegraph`<sup>Optional</sup> <a name="Neptunegraph" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.neptunegraph"></a>

```go
Neptunegraph *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#neptunegraph | AwsProvider#neptunegraph}

---

##### `Networkfirewall`<sup>Optional</sup> <a name="Networkfirewall" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkfirewall"></a>

```go
Networkfirewall *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkfirewall | AwsProvider#networkfirewall}

---

##### `Networkflowmonitor`<sup>Optional</sup> <a name="Networkflowmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkflowmonitor"></a>

```go
Networkflowmonitor *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkflowmonitor | AwsProvider#networkflowmonitor}

---

##### `Networkmanager`<sup>Optional</sup> <a name="Networkmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmanager"></a>

```go
Networkmanager *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkmanager | AwsProvider#networkmanager}

---

##### `Networkmonitor`<sup>Optional</sup> <a name="Networkmonitor" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networkmonitor"></a>

```go
Networkmonitor *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networkmonitor | AwsProvider#networkmonitor}

---

##### `Networksecuritymanager`<sup>Optional</sup> <a name="Networksecuritymanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.networksecuritymanager"></a>

```go
Networksecuritymanager *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#networksecuritymanager | AwsProvider#networksecuritymanager}

---

##### `Notifications`<sup>Optional</sup> <a name="Notifications" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notifications"></a>

```go
Notifications *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#notifications | AwsProvider#notifications}

---

##### `Notificationscontacts`<sup>Optional</sup> <a name="Notificationscontacts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.notificationscontacts"></a>

```go
Notificationscontacts *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#notificationscontacts | AwsProvider#notificationscontacts}

---

##### `Oam`<sup>Optional</sup> <a name="Oam" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.oam"></a>

```go
Oam *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#oam | AwsProvider#oam}

---

##### `Observabilityadmin`<sup>Optional</sup> <a name="Observabilityadmin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.observabilityadmin"></a>

```go
Observabilityadmin *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#observabilityadmin | AwsProvider#observabilityadmin}

---

##### `Odb`<sup>Optional</sup> <a name="Odb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.odb"></a>

```go
Odb *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#odb | AwsProvider#odb}

---

##### `Opensearch`<sup>Optional</sup> <a name="Opensearch" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearch"></a>

```go
Opensearch *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearch | AwsProvider#opensearch}

---

##### `Opensearchingestion`<sup>Optional</sup> <a name="Opensearchingestion" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchingestion"></a>

```go
Opensearchingestion *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchingestion | AwsProvider#opensearchingestion}

---

##### `Opensearchserverless`<sup>Optional</sup> <a name="Opensearchserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchserverless"></a>

```go
Opensearchserverless *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchserverless | AwsProvider#opensearchserverless}

---

##### `Opensearchservice`<sup>Optional</sup> <a name="Opensearchservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.opensearchservice"></a>

```go
Opensearchservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#opensearchservice | AwsProvider#opensearchservice}

---

##### `Organizations`<sup>Optional</sup> <a name="Organizations" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.organizations"></a>

```go
Organizations *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#organizations | AwsProvider#organizations}

---

##### `Osis`<sup>Optional</sup> <a name="Osis" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.osis"></a>

```go
Osis *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#osis | AwsProvider#osis}

---

##### `Outposts`<sup>Optional</sup> <a name="Outposts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.outposts"></a>

```go
Outposts *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#outposts | AwsProvider#outposts}

---

##### `Paymentcryptography`<sup>Optional</sup> <a name="Paymentcryptography" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.paymentcryptography"></a>

```go
Paymentcryptography *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#paymentcryptography | AwsProvider#paymentcryptography}

---

##### `Pcaconnectorad`<sup>Optional</sup> <a name="Pcaconnectorad" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcaconnectorad"></a>

```go
Pcaconnectorad *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pcaconnectorad | AwsProvider#pcaconnectorad}

---

##### `Pcs`<sup>Optional</sup> <a name="Pcs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pcs"></a>

```go
Pcs *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pcs | AwsProvider#pcs}

---

##### `Pinpoint`<sup>Optional</sup> <a name="Pinpoint" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpoint"></a>

```go
Pinpoint *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pinpoint | AwsProvider#pinpoint}

---

##### `Pinpointsmsvoicev2`<sup>Optional</sup> <a name="Pinpointsmsvoicev2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pinpointsmsvoicev2"></a>

```go
Pinpointsmsvoicev2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pinpointsmsvoicev2 | AwsProvider#pinpointsmsvoicev2}

---

##### `Pipes`<sup>Optional</sup> <a name="Pipes" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pipes"></a>

```go
Pipes *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pipes | AwsProvider#pipes}

---

##### `Polly`<sup>Optional</sup> <a name="Polly" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.polly"></a>

```go
Polly *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#polly | AwsProvider#polly}

---

##### `Pricing`<sup>Optional</sup> <a name="Pricing" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricing"></a>

```go
Pricing *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pricing | AwsProvider#pricing}

---

##### `Pricingplanmanager`<sup>Optional</sup> <a name="Pricingplanmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.pricingplanmanager"></a>

```go
Pricingplanmanager *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#pricingplanmanager | AwsProvider#pricingplanmanager}

---

##### `Prometheus`<sup>Optional</sup> <a name="Prometheus" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheus"></a>

```go
Prometheus *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#prometheus | AwsProvider#prometheus}

---

##### `Prometheusservice`<sup>Optional</sup> <a name="Prometheusservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.prometheusservice"></a>

```go
Prometheusservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#prometheusservice | AwsProvider#prometheusservice}

---

##### `Qbusiness`<sup>Optional</sup> <a name="Qbusiness" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qbusiness"></a>

```go
Qbusiness *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#qbusiness | AwsProvider#qbusiness}

---

##### `Qldb`<sup>Optional</sup> <a name="Qldb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.qldb"></a>

```go
Qldb *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#qldb | AwsProvider#qldb}

---

##### `Quicksight`<sup>Optional</sup> <a name="Quicksight" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.quicksight"></a>

```go
Quicksight *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#quicksight | AwsProvider#quicksight}

---

##### `Ram`<sup>Optional</sup> <a name="Ram" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ram"></a>

```go
Ram *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ram | AwsProvider#ram}

---

##### `Rbin`<sup>Optional</sup> <a name="Rbin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rbin"></a>

```go
Rbin *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rbin | AwsProvider#rbin}

---

##### `Rds`<sup>Optional</sup> <a name="Rds" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rds"></a>

```go
Rds *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rds | AwsProvider#rds}

---

##### `Rdsdata`<sup>Optional</sup> <a name="Rdsdata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdata"></a>

```go
Rdsdata *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rdsdata | AwsProvider#rdsdata}

---

##### `Rdsdataservice`<sup>Optional</sup> <a name="Rdsdataservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rdsdataservice"></a>

```go
Rdsdataservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rdsdataservice | AwsProvider#rdsdataservice}

---

##### `Recyclebin`<sup>Optional</sup> <a name="Recyclebin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.recyclebin"></a>

```go
Recyclebin *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#recyclebin | AwsProvider#recyclebin}

---

##### `Redshift`<sup>Optional</sup> <a name="Redshift" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshift"></a>

```go
Redshift *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshift | AwsProvider#redshift}

---

##### `Redshiftdata`<sup>Optional</sup> <a name="Redshiftdata" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdata"></a>

```go
Redshiftdata *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftdata | AwsProvider#redshiftdata}

---

##### `Redshiftdataapiservice`<sup>Optional</sup> <a name="Redshiftdataapiservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftdataapiservice"></a>

```go
Redshiftdataapiservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftdataapiservice | AwsProvider#redshiftdataapiservice}

---

##### `Redshiftserverless`<sup>Optional</sup> <a name="Redshiftserverless" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.redshiftserverless"></a>

```go
Redshiftserverless *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#redshiftserverless | AwsProvider#redshiftserverless}

---

##### `Rekognition`<sup>Optional</sup> <a name="Rekognition" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rekognition"></a>

```go
Rekognition *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rekognition | AwsProvider#rekognition}

---

##### `Resiliencehub`<sup>Optional</sup> <a name="Resiliencehub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehub"></a>

```go
Resiliencehub *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resiliencehub | AwsProvider#resiliencehub}

---

##### `Resiliencehubv2`<sup>Optional</sup> <a name="Resiliencehubv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resiliencehubv2"></a>

```go
Resiliencehubv2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resiliencehubv2 | AwsProvider#resiliencehubv2}

---

##### `Resourceexplorer2`<sup>Optional</sup> <a name="Resourceexplorer2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourceexplorer2"></a>

```go
Resourceexplorer2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourceexplorer2 | AwsProvider#resourceexplorer2}

---

##### `Resourcegroups`<sup>Optional</sup> <a name="Resourcegroups" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroups"></a>

```go
Resourcegroups *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroups | AwsProvider#resourcegroups}

---

##### `Resourcegroupstagging`<sup>Optional</sup> <a name="Resourcegroupstagging" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstagging"></a>

```go
Resourcegroupstagging *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroupstagging | AwsProvider#resourcegroupstagging}

---

##### `Resourcegroupstaggingapi`<sup>Optional</sup> <a name="Resourcegroupstaggingapi" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.resourcegroupstaggingapi"></a>

```go
Resourcegroupstaggingapi *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#resourcegroupstaggingapi | AwsProvider#resourcegroupstaggingapi}

---

##### `Rolesanywhere`<sup>Optional</sup> <a name="Rolesanywhere" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rolesanywhere"></a>

```go
Rolesanywhere *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rolesanywhere | AwsProvider#rolesanywhere}

---

##### `Route53`<sup>Optional</sup> <a name="Route53" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53"></a>

```go
Route53 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53 | AwsProvider#route53}

---

##### `Route53Domains`<sup>Optional</sup> <a name="Route53Domains" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Domains"></a>

```go
Route53Domains *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53domains | AwsProvider#route53domains}

---

##### `Route53Profiles`<sup>Optional</sup> <a name="Route53Profiles" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Profiles"></a>

```go
Route53Profiles *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53profiles | AwsProvider#route53profiles}

---

##### `Route53Recoverycontrolconfig`<sup>Optional</sup> <a name="Route53Recoverycontrolconfig" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoverycontrolconfig"></a>

```go
Route53Recoverycontrolconfig *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53recoverycontrolconfig | AwsProvider#route53recoverycontrolconfig}

---

##### `Route53Recoveryreadiness`<sup>Optional</sup> <a name="Route53Recoveryreadiness" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Recoveryreadiness"></a>

```go
Route53Recoveryreadiness *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53recoveryreadiness | AwsProvider#route53recoveryreadiness}

---

##### `Route53Resolver`<sup>Optional</sup> <a name="Route53Resolver" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.route53Resolver"></a>

```go
Route53Resolver *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#route53resolver | AwsProvider#route53resolver}

---

##### `Rum`<sup>Optional</sup> <a name="Rum" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.rum"></a>

```go
Rum *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#rum | AwsProvider#rum}

---

##### `S3`<sup>Optional</sup> <a name="S3" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3"></a>

```go
S3 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3 | AwsProvider#s3}

---

##### `S3Api`<sup>Optional</sup> <a name="S3Api" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Api"></a>

```go
S3Api *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3api | AwsProvider#s3api}

---

##### `S3Control`<sup>Optional</sup> <a name="S3Control" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Control"></a>

```go
S3Control *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3control | AwsProvider#s3control}

---

##### `S3Files`<sup>Optional</sup> <a name="S3Files" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Files"></a>

```go
S3Files *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3files | AwsProvider#s3files}

---

##### `S3Outposts`<sup>Optional</sup> <a name="S3Outposts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Outposts"></a>

```go
S3Outposts *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3outposts | AwsProvider#s3outposts}

---

##### `S3Tables`<sup>Optional</sup> <a name="S3Tables" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Tables"></a>

```go
S3Tables *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3tables | AwsProvider#s3tables}

---

##### `S3Vectors`<sup>Optional</sup> <a name="S3Vectors" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.s3Vectors"></a>

```go
S3Vectors *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#s3vectors | AwsProvider#s3vectors}

---

##### `Sagemaker`<sup>Optional</sup> <a name="Sagemaker" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sagemaker"></a>

```go
Sagemaker *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sagemaker | AwsProvider#sagemaker}

---

##### `Savingsplans`<sup>Optional</sup> <a name="Savingsplans" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.savingsplans"></a>

```go
Savingsplans *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#savingsplans | AwsProvider#savingsplans}

---

##### `Scheduler`<sup>Optional</sup> <a name="Scheduler" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.scheduler"></a>

```go
Scheduler *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#scheduler | AwsProvider#scheduler}

---

##### `Schemas`<sup>Optional</sup> <a name="Schemas" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.schemas"></a>

```go
Schemas *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#schemas | AwsProvider#schemas}

---

##### `Secretsmanager`<sup>Optional</sup> <a name="Secretsmanager" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.secretsmanager"></a>

```go
Secretsmanager *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#secretsmanager | AwsProvider#secretsmanager}

---

##### `Securityhub`<sup>Optional</sup> <a name="Securityhub" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityhub"></a>

```go
Securityhub *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securityhub | AwsProvider#securityhub}

---

##### `Securityir`<sup>Optional</sup> <a name="Securityir" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securityir"></a>

```go
Securityir *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securityir | AwsProvider#securityir}

---

##### `Securitylake`<sup>Optional</sup> <a name="Securitylake" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.securitylake"></a>

```go
Securitylake *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#securitylake | AwsProvider#securitylake}

---

##### `Serverlessapplicationrepository`<sup>Optional</sup> <a name="Serverlessapplicationrepository" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapplicationrepository"></a>

```go
Serverlessapplicationrepository *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessapplicationrepository | AwsProvider#serverlessapplicationrepository}

---

##### `Serverlessapprepo`<sup>Optional</sup> <a name="Serverlessapprepo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessapprepo"></a>

```go
Serverlessapprepo *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessapprepo | AwsProvider#serverlessapprepo}

---

##### `Serverlessrepo`<sup>Optional</sup> <a name="Serverlessrepo" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.serverlessrepo"></a>

```go
Serverlessrepo *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#serverlessrepo | AwsProvider#serverlessrepo}

---

##### `Servicecatalog`<sup>Optional</sup> <a name="Servicecatalog" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalog"></a>

```go
Servicecatalog *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicecatalog | AwsProvider#servicecatalog}

---

##### `Servicecatalogappregistry`<sup>Optional</sup> <a name="Servicecatalogappregistry" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicecatalogappregistry"></a>

```go
Servicecatalogappregistry *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicecatalogappregistry | AwsProvider#servicecatalogappregistry}

---

##### `Servicediscovery`<sup>Optional</sup> <a name="Servicediscovery" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicediscovery"></a>

```go
Servicediscovery *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicediscovery | AwsProvider#servicediscovery}

---

##### `Servicequotas`<sup>Optional</sup> <a name="Servicequotas" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.servicequotas"></a>

```go
Servicequotas *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#servicequotas | AwsProvider#servicequotas}

---

##### `Ses`<sup>Optional</sup> <a name="Ses" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ses"></a>

```go
Ses *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ses | AwsProvider#ses}

---

##### `Sesv2`<sup>Optional</sup> <a name="Sesv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sesv2"></a>

```go
Sesv2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sesv2 | AwsProvider#sesv2}

---

##### `Sfn`<sup>Optional</sup> <a name="Sfn" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sfn"></a>

```go
Sfn *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sfn | AwsProvider#sfn}

---

##### `Shield`<sup>Optional</sup> <a name="Shield" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.shield"></a>

```go
Shield *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#shield | AwsProvider#shield}

---

##### `Signer`<sup>Optional</sup> <a name="Signer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.signer"></a>

```go
Signer *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#signer | AwsProvider#signer}

---

##### `Sns`<sup>Optional</sup> <a name="Sns" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sns"></a>

```go
Sns *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sns | AwsProvider#sns}

---

##### `Sqs`<sup>Optional</sup> <a name="Sqs" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sqs"></a>

```go
Sqs *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sqs | AwsProvider#sqs}

---

##### `Ssm`<sup>Optional</sup> <a name="Ssm" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssm"></a>

```go
Ssm *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssm | AwsProvider#ssm}

---

##### `Ssmcontacts`<sup>Optional</sup> <a name="Ssmcontacts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmcontacts"></a>

```go
Ssmcontacts *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmcontacts | AwsProvider#ssmcontacts}

---

##### `Ssmincidents`<sup>Optional</sup> <a name="Ssmincidents" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmincidents"></a>

```go
Ssmincidents *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmincidents | AwsProvider#ssmincidents}

---

##### `Ssmquicksetup`<sup>Optional</sup> <a name="Ssmquicksetup" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmquicksetup"></a>

```go
Ssmquicksetup *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmquicksetup | AwsProvider#ssmquicksetup}

---

##### `Ssmsap`<sup>Optional</sup> <a name="Ssmsap" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssmsap"></a>

```go
Ssmsap *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssmsap | AwsProvider#ssmsap}

---

##### `Sso`<sup>Optional</sup> <a name="Sso" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sso"></a>

```go
Sso *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sso | AwsProvider#sso}

---

##### `Ssoadmin`<sup>Optional</sup> <a name="Ssoadmin" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.ssoadmin"></a>

```go
Ssoadmin *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#ssoadmin | AwsProvider#ssoadmin}

---

##### `Stepfunctions`<sup>Optional</sup> <a name="Stepfunctions" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.stepfunctions"></a>

```go
Stepfunctions *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#stepfunctions | AwsProvider#stepfunctions}

---

##### `Storagegateway`<sup>Optional</sup> <a name="Storagegateway" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.storagegateway"></a>

```go
Storagegateway *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#storagegateway | AwsProvider#storagegateway}

---

##### `Sts`<sup>Optional</sup> <a name="Sts" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.sts"></a>

```go
Sts *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#sts | AwsProvider#sts}

---

##### `Swf`<sup>Optional</sup> <a name="Swf" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.swf"></a>

```go
Swf *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#swf | AwsProvider#swf}

---

##### `Synthetics`<sup>Optional</sup> <a name="Synthetics" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.synthetics"></a>

```go
Synthetics *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#synthetics | AwsProvider#synthetics}

---

##### `Taxsettings`<sup>Optional</sup> <a name="Taxsettings" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.taxsettings"></a>

```go
Taxsettings *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#taxsettings | AwsProvider#taxsettings}

---

##### `Timestreaminfluxdb`<sup>Optional</sup> <a name="Timestreaminfluxdb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreaminfluxdb"></a>

```go
Timestreaminfluxdb *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreaminfluxdb | AwsProvider#timestreaminfluxdb}

---

##### `Timestreamquery`<sup>Optional</sup> <a name="Timestreamquery" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamquery"></a>

```go
Timestreamquery *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreamquery | AwsProvider#timestreamquery}

---

##### `Timestreamwrite`<sup>Optional</sup> <a name="Timestreamwrite" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.timestreamwrite"></a>

```go
Timestreamwrite *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#timestreamwrite | AwsProvider#timestreamwrite}

---

##### `Transcribe`<sup>Optional</sup> <a name="Transcribe" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribe"></a>

```go
Transcribe *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transcribe | AwsProvider#transcribe}

---

##### `Transcribeservice`<sup>Optional</sup> <a name="Transcribeservice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transcribeservice"></a>

```go
Transcribeservice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transcribeservice | AwsProvider#transcribeservice}

---

##### `Transfer`<sup>Optional</sup> <a name="Transfer" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.transfer"></a>

```go
Transfer *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#transfer | AwsProvider#transfer}

---

##### `Uxc`<sup>Optional</sup> <a name="Uxc" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.uxc"></a>

```go
Uxc *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#uxc | AwsProvider#uxc}

---

##### `Verifiedpermissions`<sup>Optional</sup> <a name="Verifiedpermissions" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.verifiedpermissions"></a>

```go
Verifiedpermissions *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#verifiedpermissions | AwsProvider#verifiedpermissions}

---

##### `Vpclattice`<sup>Optional</sup> <a name="Vpclattice" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.vpclattice"></a>

```go
Vpclattice *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#vpclattice | AwsProvider#vpclattice}

---

##### `Waf`<sup>Optional</sup> <a name="Waf" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.waf"></a>

```go
Waf *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#waf | AwsProvider#waf}

---

##### `Wafregional`<sup>Optional</sup> <a name="Wafregional" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafregional"></a>

```go
Wafregional *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wafregional | AwsProvider#wafregional}

---

##### `Wafv2`<sup>Optional</sup> <a name="Wafv2" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wafv2"></a>

```go
Wafv2 *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wafv2 | AwsProvider#wafv2}

---

##### `Wellarchitected`<sup>Optional</sup> <a name="Wellarchitected" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.wellarchitected"></a>

```go
Wellarchitected *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#wellarchitected | AwsProvider#wellarchitected}

---

##### `Workmail`<sup>Optional</sup> <a name="Workmail" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workmail"></a>

```go
Workmail *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workmail | AwsProvider#workmail}

---

##### `Workspaces`<sup>Optional</sup> <a name="Workspaces" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspaces"></a>

```go
Workspaces *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workspaces | AwsProvider#workspaces}

---

##### `Workspacesweb`<sup>Optional</sup> <a name="Workspacesweb" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.workspacesweb"></a>

```go
Workspacesweb *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#workspacesweb | AwsProvider#workspacesweb}

---

##### `Xray`<sup>Optional</sup> <a name="Xray" id="@cdktn/provider-aws.provider.AwsProviderEndpoints.property.xray"></a>

```go
Xray *string
```

- *Type:* *string

Use this to override the default service endpoint URL.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#xray | AwsProvider#xray}

---

### AwsProviderIgnoreTags <a name="AwsProviderIgnoreTags" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-aws-go/aws/v27/provider"

&provider.AwsProviderIgnoreTags {
	KeyPrefixes: *[]*string,
	Keys: *[]*string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keyPrefixes">KeyPrefixes</a></code> | <code>*[]*string</code> | Resource tag key prefixes to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEY_PREFIXES environment variable. |
| <code><a href="#@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keys">Keys</a></code> | <code>*[]*string</code> | Resource tag keys to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEYS environment variable. |

---

##### `KeyPrefixes`<sup>Optional</sup> <a name="KeyPrefixes" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keyPrefixes"></a>

```go
KeyPrefixes *[]*string
```

- *Type:* *[]*string

Resource tag key prefixes to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEY_PREFIXES environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#key_prefixes | AwsProvider#key_prefixes}

---

##### `Keys`<sup>Optional</sup> <a name="Keys" id="@cdktn/provider-aws.provider.AwsProviderIgnoreTags.property.keys"></a>

```go
Keys *[]*string
```

- *Type:* *[]*string

Resource tag keys to ignore across all resources. Can also be configured with the TF_AWS_IGNORE_TAGS_KEYS environment variable.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/hashicorp/aws/6.75.0/docs#keys | AwsProvider#keys}

---



